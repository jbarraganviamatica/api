import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { EntityManager } from 'typeorm';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpProveedorActualizarInterface, 
    CxpProveedorGetAllInterface, 
    CxpProveedorIngresarInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpProveedor.interface ';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpProveedorComponent from './component';
import SeguridadHelper from "../../../helpers/seguridadHelper";
import { 
    URL_PERSONA_PROVEEDOR, 
    URL_PERSONA_CONTACTO, 
    URL_PERSONA_DIRECCION,
    URL_RELACION_PERSONA,
    URL_PERSONA, 
} from "../../../globals/seguridad/urlEndpoints";
import { 
    PersonaDireccionHardDeleteInterface, 
    PersonaDireccionInsertInterface, 
    PersonaDireccionProcesoInterface 
} from "../../../interfaces/seguridad/personaDireccion.interface";
import { 
    PersonaContactoHardDeleteInterface, 
    PersonaContactoInsertInterface, 
    PersonaContactoProcesoInterface 
} from "../../../interfaces/seguridad/personaContacto.interface";
import { COD_TIPO_PERSONA_PROVEEDOR } from "../../../globals/configuracion/environment";
import { RelacionPersonaProcesoInterface } from "../../../interfaces/seguridad/relacionPersona.interface";
import CxpProvAccionistaComponent from "../prov-accionista/component";
import { NO_EXISTE_LISTADO } from "../../../globals/seguridad/mensajes";
export default class CxpProveedorController implements ControllerInterface {
    
    /**
     * @description Lista proveedor por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpProveedorGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpProveedorComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Lista proveedor por cod proveedor
     * @param req 
     * @returns object
     */
      async getByCodProveedor(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codProveedor        = Number(req.params.codProveedor);

            let [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                cnx,
                codEmpresa,
                codProveedor
            );

            if (!datosProveedor)
                datosProveedor = null;
                
            return datosProveedor;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar proveedores por cod empresa y cod clase proveedor para combo
     * @param req 
     * @returns array
     */
    async getComboByCodClaseProveedor(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codClaseProveedor = Number(req.params.codClaseProveedor);
            
            const datosCombo = await new CxpProveedorComponent().getComboByCodClaseProveedor(
                cnx, 
                codEmpresa,
                codClaseProveedor
            );

            if (datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('proveedores'));
            
            return datosCombo;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa proveedor, ingresa/actualiza persona, persona direccion,
     *  persona contacto, accionista
     * @param req 
     * @returns object
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        let datosExistePersona            = null,
            payloadPersona                = null,
            codPersona                    = 0,
            arrCodSecuenciaDir: number[]  = [],
            arrCodSecuenciaCont: number[] = [],
            pasoPersona                   = 0,
            pasoRelacionPersona           = 0,
            pasoPersonaDireccion          = 0,
            pasoPersonaContacto           = 0;
        
        const { 
            persona,
            proveedor,
            arrObjIngPersonaDireccion,
            arrObjIngPersonaContacto,
            objAccionista
        } = req.body as CxpProveedorIngresarInterface;

        const {
            tipoIdentificacion,
            numIdentificacion,
            codPais
        } = persona;
        const { codEmpresa } = proveedor;
        
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                try {
                    const { data: { data: respExistePersona } } = await SeguridadHelper.getPersona(tipoIdentificacion, numIdentificacion);
                    datosExistePersona = respExistePersona;
                } catch (error) {
                    datosExistePersona = null;
                }

                if (!datosExistePersona) {
                    try {
                        const bodyPersona = {
                            ...persona
                        }
                        const { data: { data: datosPersona } } = await SeguridadHelper.insert(URL_PERSONA_PROVEEDOR, bodyPersona);    
                        
                        codPersona  = datosPersona.codPersona;
                        pasoPersona = 1;
                       
                    } catch (error) {
                        throw error;
                    }
                } else {
                    try {
                        const bodyPersona = {
                            ...persona
                        }  
                        const { data: { data: datosPersona } } = await SeguridadHelper.updatePersona(
                            URL_PERSONA_PROVEEDOR,
                            datosExistePersona.codPersona,
                            bodyPersona
                        );
                        
                        codPersona  = datosPersona.codPersona;
                        pasoPersona = 2;
                    } catch (error) {
                        throw error;
                    }
                }
                await this.insertRelacionPersona(
                    codEmpresa, 
                    codPersona, 
                    COD_TIPO_PERSONA_PROVEEDOR
                );
                pasoRelacionPersona = 1;

                proveedor.codPersona    = codPersona;

                const codProveedor = await new CxpProveedorComponent().insert(cnxTran, proveedor);
                
                if (arrObjIngPersonaDireccion.length > 0) {
                    const respPersonaDireccion = await this.insertArrObjPersonaDireccion(
                        codPersona, 
                        codPais, 
                        arrObjIngPersonaDireccion
                    );
                    arrCodSecuenciaDir   = respPersonaDireccion;
                    pasoPersonaDireccion = 1;
                }

                if (arrObjIngPersonaContacto.length > 0) {
                    const respPersonaContacto = await this.insertArrObjPersonaContacto(codPersona, arrObjIngPersonaContacto);
                    arrCodSecuenciaCont = respPersonaContacto;
                    pasoPersonaContacto = 1;
                }

                if(objAccionista.codCuenta != null ){
                    objAccionista.codEmpresa = codEmpresa;
                    objAccionista.codProvAccionista = codProveedor;
                    await new CxpProvAccionistaComponent().insert(
                        cnxTran,
                        objAccionista
                    );
                }

                return {
                    codProveedor,
                    codPersona
                };

            } catch (error) {

                if (pasoPersona === 1)
                    await SeguridadHelper.delete(URL_PERSONA, codPersona);
                else if (pasoPersona === 2) {
                    payloadPersona = {
                        tipoIdentificacion: datosExistePersona.tipoIdentificacion,
                        numIdentificacion : datosExistePersona.numIdentificacion,
                        razonSocial       : datosExistePersona.razonSocial,
                        nombreComercial   : datosExistePersona.nombreComercial,
                        nombres           : datosExistePersona.nombres,
                        apellidos         : datosExistePersona.apellidos,
                        estCivil          : datosExistePersona.estCivil,
                        codPais           : datosExistePersona.codPais,
                        email             : datosExistePersona.email,
                        fechaNacimiento   : datosExistePersona.fechaNacimiento,
                        tipoSujeto        : datosExistePersona.tipoSujeto,
                    };

                    await SeguridadHelper.updatePersona(
                        URL_PERSONA_PROVEEDOR,
                        codPersona,
                        payloadPersona
                    );
                }
                if (pasoRelacionPersona === 1)
                    await this.hardDeleteRelacionPersona(
                        codEmpresa,
                        codPersona,
                        COD_TIPO_PERSONA_PROVEEDOR
                    );
                if (pasoPersonaDireccion === 1) 
                    await this.hardDeleteArrObjPersonaDireccion(codPersona, arrCodSecuenciaDir);
            
                if (pasoPersonaContacto === 1)
                    await this.hardDeleteArrObjPersonaContacto(codPersona, arrCodSecuenciaCont);
                throw error;
            }
        });
    }   

    /**
     * @description Actualiza proveedor, actualiza persona, ingresa/actualiza/elimina persona direccion, 
     *  persona contacto
     * @param req 
     * @returns object
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        let datosExistePersona                 = null,
            payloadPersona                     = null,
            arrObjDatosPersonaDireccion: any[] = [],
            arrObjDatosPersonaContacto: any[]  = [],
            arrCodSecuenciaDir: number[]       = [],
            arrCodSecuenciaCont: number[]      = [],
            pasoPersona                        = 0,
            pasoPersonaDireccionIng            = 0,
            pasoPersonaDireccionAct            = 0,
            pasoPersonaDireccionElim           = 0,
            pasoPersonaContactoIng             = 0,
            pasoPersonaContactoAct             = 0,
            pasoPersonaContactoElim            = 0;

        const codEmpresa = Number(req.params.codEmpresa);
        const codProveedor = Number(req.params.codProveedor);
        
        const { 
            persona,
            proveedor,
            arrObjIngPersonaDireccion,
            arrObjActPersonaDireccion,
            arrElimCodSecuenciaDir,
            arrObjIngPersonaContacto,
            arrObjActPersonaContacto,
            arrElimCodSecuenciaCont,
            objAccionista
        } = req.body as CxpProveedorActualizarInterface;      
        
        const { 
            tipoIdentificacion, 
            numIdentificacion, 
            codPais 
        } = persona;

        const { codPersona } = proveedor;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {

            try {

                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                try {
                    const { data: { data: respExistePersona } } = await SeguridadHelper.getPersona(tipoIdentificacion, numIdentificacion);
                    datosExistePersona = respExistePersona;
                } catch (error) {
                    datosExistePersona = null;
                }
                
                try {
                    
                    const bodyPersona = {
                        ...persona
                    }
                    
                    await SeguridadHelper.updatePersona(
                        URL_PERSONA_PROVEEDOR,
                        codPersona,
                        bodyPersona
                    );
                    pasoPersona = 1;
                    
                } catch (error) {
                    throw error;
                }

                delete proveedor.codPersona;
                
                await new CxpProveedorComponent().update(
                    cnxTran,
                    codEmpresa,
                    codProveedor,
                    proveedor
                );

                try {
                    const { data : { data: datosPersonaDireccion } } = await SeguridadHelper.getByCod(URL_PERSONA_DIRECCION, codPersona);
                    arrObjDatosPersonaDireccion = datosPersonaDireccion;
                } catch (error) {
                    arrObjDatosPersonaDireccion = [];
                }

                try {
                    const { data: { data: datosPersonaContacto } } = await SeguridadHelper.getByCod(URL_PERSONA_CONTACTO, codPersona);
                    arrObjDatosPersonaContacto = datosPersonaContacto;
                } catch (error) {
                    arrObjDatosPersonaContacto = [];
                }

                if (arrElimCodSecuenciaDir.length > 0) {
                    await this.hardDeleteArrObjPersonaDireccion(codPersona, arrElimCodSecuenciaDir);
                    pasoPersonaDireccionElim = 1;
                }

                if (arrObjActPersonaDireccion.length > 0) {
                    await this.updateArrObjPersonaDireccion(codPersona, arrObjActPersonaDireccion);
                    pasoPersonaDireccionAct = 1;
                }

                if (arrObjIngPersonaDireccion.length > 0) {
                    const respPersonaDireccion = await this.insertArrObjPersonaDireccion(
                        codPersona,
                        codPais,
                        arrObjIngPersonaDireccion
                    );
                    arrCodSecuenciaDir      = respPersonaDireccion;
                    pasoPersonaDireccionIng = 1;
                }

                if (arrElimCodSecuenciaCont.length > 0) {
                    await this.hardDeleteArrObjPersonaContacto(codPersona, arrElimCodSecuenciaCont);
                    pasoPersonaContactoElim = 1;
                }

                if (arrObjActPersonaContacto.length > 0) {
                    await this.updateArrObjPersonaContacto(codPersona, arrObjActPersonaContacto);
                    pasoPersonaContactoAct = 1;
                }

                if (arrObjIngPersonaContacto.length > 0) {
                    const respPersonaContacto = await this.insertArrObjPersonaContacto(codPersona, arrObjIngPersonaContacto);
                    arrCodSecuenciaCont    = respPersonaContacto;
                    pasoPersonaContactoIng = 1;
                }

                if(objAccionista.codCuenta > 0){
                    await new CxpProvAccionistaComponent().update(
                        cnxTran,
                        codEmpresa,
                        codProveedor,
                        objAccionista
                    );
                }

                return {
                    codProveedor,
                    codPersona
                };

            } catch (error) {

                if (pasoPersona === 1) {
                    payloadPersona = {
                        tipoIdentificacion: datosExistePersona.tipoIdentificacion,
                        numIdentificacion : datosExistePersona.numIdentificacion,
                        razonSocial       : datosExistePersona.razonSocial,
                        nombreComercial   : datosExistePersona.nombreComercial,
                        nombres           : datosExistePersona.nombres,
                        apellidos         : datosExistePersona.apellidos,
                        estCivil          : datosExistePersona.estCivil,
                        codPais           : datosExistePersona.codPais,
                        email             : datosExistePersona.email,
                        fechaNacimiento   : datosExistePersona.fechaNacimiento,
                        tipoSujeto        : datosExistePersona.tipoSujeto,
                    };

                    await SeguridadHelper.updatePersona(
                        URL_PERSONA_PROVEEDOR,
                        codPersona,
                        payloadPersona
                    );
                }

                if (pasoPersonaDireccionIng === 1) 
                    await this.hardDeleteArrObjPersonaDireccion(codPersona, arrCodSecuenciaDir);

                if (pasoPersonaDireccionAct === 1) {
                    const arrActCodSecuenciaDir = arrObjActPersonaDireccion.map(obj => obj.codSecuenciaDir);
                    let arrObjDatos             = arrObjDatosPersonaDireccion.filter(obj => arrActCodSecuenciaDir.includes(obj.codSecuenciaDir));

                    arrObjDatos = arrObjDatos.map(obj => {
                        delete obj.codPersona;
                        return obj;
                    });

                    await this.updateArrObjPersonaDireccion(codPersona, arrObjDatos);
                }      
                
                if (pasoPersonaDireccionElim === 1) {
                    let arrObjDatos = arrObjDatosPersonaDireccion.filter(obj => arrElimCodSecuenciaDir.includes(obj.codSecuenciaDir));

                    arrObjDatos = arrObjDatos.map(obj => {
                        delete obj.codPersona;
                        delete obj.codSecuenciaDir;
                        delete obj.codPais;
                        return obj;
                    });                

                    await this.insertArrObjPersonaDireccion(
                        codPersona,
                        codPais,
                        arrObjDatos
                    );
                }

                if (pasoPersonaContactoIng === 1)
                    await this.hardDeleteArrObjPersonaContacto(codPersona, arrCodSecuenciaCont);

                if (pasoPersonaContactoAct === 1) {
                    const arrActCodSecuenciaCont = arrObjActPersonaContacto.map(obj => obj.secContacto);
                    let arrObjDatos              = arrObjDatosPersonaContacto.filter(obj => arrActCodSecuenciaCont.includes(obj.secContacto));

                    arrObjDatos = arrObjDatos.map(obj => {
                        delete obj.codPersona;
                        return obj;
                    });

                    await this.updateArrObjPersonaContacto(codPersona, arrObjDatos);
                }                

                if (pasoPersonaContactoElim === 1) {
                    let arrObjDatos = arrObjDatosPersonaContacto.filter(obj => arrElimCodSecuenciaCont.includes(obj.secContacto));

                    arrObjDatos = arrObjDatos.map(obj => {
                        delete obj.codPersona;
                        delete obj.secContacto;
                        return obj;
                    });

                    await this.insertArrObjPersonaContacto(codPersona, arrObjDatos);
                }
                throw error;
            }
        });
    }

    private async insertArrObjPersonaDireccion(
        codPersona: number,
        codPais: number,
        arrObjIngPersonaDireccion: PersonaDireccionProcesoInterface[]
    ) {
        try {
            const objPersonaDireccion: PersonaDireccionInsertInterface = {
                codPersona,
                codPais,
                arrObjPersonaDireccion: arrObjIngPersonaDireccion
            };

            const { data: { data: respPersonaDireccion } } = await SeguridadHelper.insert(URL_PERSONA_DIRECCION, objPersonaDireccion);
            
            return respPersonaDireccion.arrCodSecuenciaDir;
        } catch (error) {
            throw error;
        }
    }

    private async updateArrObjPersonaDireccion(
        codPersona: number,
        arrObjPersonaDireccion: PersonaDireccionProcesoInterface[]
    ) {
        try {
            await SeguridadHelper.updatePersona(
                URL_PERSONA_DIRECCION, 
                codPersona, 
                { arrObjPersonaDireccion }
            );

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArrObjPersonaDireccion(
        codPersona: number,
        arrElimCodSecuenciaDir: number[]
    ) {
        try {
            const objPersonaDireccion: PersonaDireccionHardDeleteInterface = {
                codPersona,
                listaCodSecuenciaDir: arrElimCodSecuenciaDir.join()
            };

            await SeguridadHelper.hardDeleteWithQueryParams(URL_PERSONA_DIRECCION, objPersonaDireccion);

            return true;
        } catch (error) {
            throw error;   
        }
    }

    private async insertArrObjPersonaContacto(
        codPersona: number,
        arrObjIngPersonaContacto: PersonaContactoProcesoInterface[]
    ) {
        try {
            const objPersonaContacto: PersonaContactoInsertInterface = {
                codPersona,
                arrObjPersonaContacto: arrObjIngPersonaContacto
            };

            const { data: { data: respPersonaContacto } } = await SeguridadHelper.insert(URL_PERSONA_CONTACTO, objPersonaContacto);

            return respPersonaContacto.arrSecContacto;
        } catch (error) {
            throw error;   
        }
    }

    private async updateArrObjPersonaContacto(
        codPersona: number,
        arrObjPersonaContacto: PersonaContactoProcesoInterface[]
    ) {
        try {
            await SeguridadHelper.updatePersona(
                URL_PERSONA_CONTACTO,
                codPersona,
                { arrObjPersonaContacto }
            );

            return true;
        } catch (error) {
            throw error;   
        }
    }

    private async hardDeleteArrObjPersonaContacto(
        codPersona: number,
        arrElimCodSecuenciaCont: number[]
    ) {
        try {
            const objPersonaContacto: PersonaContactoHardDeleteInterface = {
                codPersona,
                listaSecContacto: arrElimCodSecuenciaCont.join()
            };

            await SeguridadHelper.hardDeleteWithQueryParams(URL_PERSONA_CONTACTO, objPersonaContacto);

            return true;
        } catch (error) {
            throw error;
        }
    }   

    private async insertRelacionPersona(
        codEmpresa: number,
        codPersona: number,
        codTipoPersona: number
    ) {
        try {
            const objRelacionPersona: RelacionPersonaProcesoInterface = {
                codEmpresa,
                codPersona,
                codTipoPersona
            };

            await SeguridadHelper.insert(URL_RELACION_PERSONA, objRelacionPersona);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteRelacionPersona(
        codEmpresa: number,
        codPersona: number,
        codTipoPersona: number
    ) {
        try {
            const objRelacionPersona: RelacionPersonaProcesoInterface = {
                codEmpresa,
                codPersona,
                codTipoPersona
            };

            await SeguridadHelper.hardDeleteWithQueryParams(URL_RELACION_PERSONA, objRelacionPersona);

            return true;
        } catch (error) {
            throw error;
        }
    } 
    
    async delete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codProveedor      = Number(req.params.codProveedor); 

            await new CxpProveedorComponent().delete(
                cnx,
                codEmpresa,
                codProveedor
            );

            return {
                codProveedor
            };
        } catch (error) {
            throw error;
        }
    }
    
}