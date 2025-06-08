import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizProveedorComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { RelacionPersonaProcesoInterface } from '../../../interfaces/seguridad/relacionPersona.interface';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { 
    URL_GENERAR_PDF,
    URL_GUARDAR_PDF,
    URL_PERSONA,
    URL_PERSONA_DIRECCION, 
    URL_PERSONA_FIDUNEGOCIO, 
    URL_RELACION_PERSONA 
} from '../../../globals/seguridad/urlEndpoints';
import { 
    ArrObjControlMatrizProvInterface, 
    CumMatrizProveedorGetAllInterface, 
    CumMatrizProveedorInsertInterface, 
    CumMatrizProveedorUpdateInterface 
} from '../../../interfaces/financiero/cumplimiento/cumMatrizProveedor.interface';
import { CumMatrizProveedorModel } from '../../../entities/cumMatrizProveedorModel';
import { COD_REPORTE_MATRIZ_PROVEEDOR, COD_TIPO_PERSONA_PROVEEDOR, URL_MS_ARCHIVO } from '../../../globals/configuracion/environment';
import ArchivoHelper from '../../../helpers/archivoHelper';
import { URL_ARCHIVO_BASE64 } from '../../../globals/archivo/urlEndpoints';
import CxpProveedorComponent from '../../cuentas-por-pagar/proveedor/component';
import { CxpProveedoresModel } from '../../../entities/cxpProveedoresModel';
import { 
    CumMatrizProveedorDetalleProcesoInterface, 
    CumMatrizProveedorDetalleUpdateCondInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizProveedorDetalle.interface';
import { CumMatrizProveedorDetalleModel } from '../../../entities/cumMatrizProveedorDetalleModel';
import CumMatrizProveedorDetalleComponent from '../matriz-proveedor-detalle/component';
import CumMatrizProveedorControlesComponent from '../matriz-proveedor-controles/component';
import CumMatrizProveedorHistoricoComponent from '../matriz-proveedor-historico/component';
import { CumMatrizProveedorHistoricoProcesoInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizProveedorHistorico.interface';
import { 
    PersonaDireccionHardDeleteInterface, 
    PersonaDireccionInsertInterface, 
    PersonaDireccionProcesoInterface 
} from '../../../interfaces/seguridad/personaDireccion.interface';
import axios from 'axios';

export default class CumMatrizProveedorController implements ControllerInterface {
    
    /**
     * @description Lista Matriz Proveedor por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumMatrizProveedorGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumMatrizProveedorComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar Matriz proveedor por cod matriz 
     * @param req 
     * @returns object
     */
    async getByCodMatriz(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codMatriz        = Number(req.params.codMatriz);

            const [ datos ] = await new CumMatrizProveedorComponent().getByCodMatriz(
                cnx,
                codMatriz
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('matriz proveedor'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Matriz proveedor
     * ingresa cum matriz proveedor
     * ingresa cum matriz proveedor detalle
     * ingresa cum matriz proveedor controles
     * (opcional) ingresa relacion persona
     * (opcional) ingresa proveedor
     * (opcional) actualiza persona 
     * @param req 
     * @returns codMatriz
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        let datosExistePersona = null,
            pasoPersona = 0,
            pasoRelacionPersona = 0,
            codProveedorAux = null,
            pasoPersonaDireccion = 0,
            codPersonaAux = null,
            arrCodSecuenciaDir: number[]  = []

        const { 
            persona, 
            proveedor, 
            matrizProveedor, 
            arrObjDetalleMatriz, 
            arrObjControlMatriz 
        } = req.body as CumMatrizProveedorInsertInterface;

        const { 
            codPersona, 
            numIdentificacion, 
            tipoIdentificacion, 
            razonSocial, 
            nombres, 
            apellidos,
            nombreComercial,
            codPais
        } = persona;
        const { codEmpresa, codProveedor } = proveedor;
        codProveedorAux = codProveedor;
        codPersonaAux = codPersona;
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
                    throw error;
                }

                if(!datosExistePersona){
                    try {
                        const { codPersona, ...payloadPersona } = persona;
                        const { data: { data: datosPersona } } = await SeguridadHelper.insert(URL_PERSONA_FIDUNEGOCIO, payloadPersona);    
                        codPersonaAux  = datosPersona.codPersona;
                        pasoPersona = 1;

                        const arrObjDireccion = [
                            {
                                codTipoDir         : 'P',
                                codProvincia       : null,
                                codCanton          : null,
                                codParroquia       : null,
                                direccion          : 'NA',
                                telefono           : '',
                                fax                : '',
                                celular            : '',
                                direccionReferencia: ''
                            }
                        ]

                        const respPersonaDireccion = await this.insertArrObjPersonaDireccion(
                            codPersonaAux, 
                            codPais, 
                            arrObjDireccion
                        );
                        arrCodSecuenciaDir   = respPersonaDireccion;
                        pasoPersonaDireccion = 1;

                    } catch (error) {
                        throw error;
                    }
                }else{
                    try {
                        const { codPersona, ...payloadPersona  } = persona;
                        await SeguridadHelper.updateSimple(
                            URL_PERSONA_FIDUNEGOCIO,
                            codPersonaAux,
                            payloadPersona
                        );
                        pasoPersona = 2;
                    } catch (error) {
                        throw error;
                    }
                }

                const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                    cnxTran,
                    codEmpresa,
                    codProveedor
                );

                const vtsProveedorModel  = proveedor as CxpProveedoresModel;
                if(datosProveedor){
                    await new CxpProveedorComponent().update(
                        cnxTran,
                        codEmpresa,
                        codProveedor,
                        vtsProveedorModel
                    );
                }else{
                    await this.insertRelacionPersona(
                        codEmpresa, 
                        codPersonaAux, 
                        COD_TIPO_PERSONA_PROVEEDOR
                    );
                    pasoRelacionPersona = 1;

                    vtsProveedorModel.codPersona = codPersonaAux;
                    codProveedorAux = await new CxpProveedorComponent().insert(
                        cnxTran,
                        vtsProveedorModel
                    );
                }
                
                let nombreRazonSocial =  razonSocial || nombreComercial;
                if(tipoIdentificacion !== 'R')
                    nombreRazonSocial = `${nombres} ${apellidos}`;

                const payloadMatriz = matrizProveedor as CumMatrizProveedorModel;
                payloadMatriz.codEmpresa = codEmpresa;
                payloadMatriz.codPersona = codPersonaAux;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
                payloadMatriz.tipoIdentificacion = tipoIdentificacion;
                payloadMatriz.codProveedor = codProveedorAux;

                const codMatriz = await new CumMatrizProveedorComponent().insert(
                    cnxTran,
                    payloadMatriz
                );

                await this.insertArrObjMatrizDetalle(
                    cnxTran,
                    codMatriz,
                    arrObjDetalleMatriz
                );

                await this.insertArrObjControles(
                    cnxTran,
                    codEmpresa,
                    codMatriz,
                    arrObjControlMatriz
                );

                return {
                    codMatriz
                }
                 
            } catch (error) {
                if (pasoPersona === 2){

                    const payloadPersona = {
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
                    };

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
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

                if (pasoPersonaDireccion === 1){
                    await this.hardDeleteArrObjPersonaDireccion(codPersonaAux, arrCodSecuenciaDir);
                }

                if (pasoPersona === 1){
                    await SeguridadHelper.hardDelete(URL_PERSONA, codPersonaAux);
                }

                for(const control of arrObjControlMatriz){
                    if(control.isInserted){
                        await this.hardDeleteArchivo(codEmpresa, control.adjunto);
                    }
                }

                throw error;
            }
        })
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

    private async insertArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrObjDetalle: CumMatrizProveedorDetalleProcesoInterface[],
    ) {
        try {

            for(const det of arrObjDetalle){
                det.secDetalle = 1;
                
                const [matrizDet] = await cnx.cnxProceso.find(CumMatrizProveedorDetalleModel, {
                    where: { codMatriz, codSeccion: det.codSeccion },
                    order: { secDetalle : 'DESC'},
                });
                
                if(matrizDet)
                    det.secDetalle = matrizDet.secDetalle + 1;

                det.codMatriz = codMatriz;
                await new CumMatrizProveedorDetalleComponent().insert(
                    cnx,
                    det
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertArrObjControles(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjDetalle: ArrObjControlMatrizProvInterface[],
    ) {
        try {

            for(const det of arrObjDetalle){
                const { adjunto } = det;
                det.codMatriz = codMatriz;

                if (det.adjunto) {
                    const rutaGenerada = await this.insertArchivo(codEmpresa, adjunto);
                    det.adjunto = rutaGenerada;
                    det.isInserted = true;
                }

                await new CumMatrizProveedorControlesComponent().insert(
                    cnx,
                    det
                );
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateArrObjControles(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjControl: ArrObjControlMatrizProvInterface[],
    ) {
        try {

            for(const det of arrObjControl){
                const { adjunto, codControl } = det;
                det.codMatriz = codMatriz;

                const [ control ] = await new CumMatrizProveedorControlesComponent().getByCodMatrizAndCodControl(
                    cnx,
                    codMatriz,
                    codControl
                );

                if(adjunto.length > 0 && control.adjunto !== adjunto){
                    const rutaGenerada = await this.insertArchivo(codEmpresa, adjunto);
                    det.adjunto = rutaGenerada;
                }

                await new CumMatrizProveedorControlesComponent().update(
                    cnx,
                    codMatriz,
                    codControl,
                    det
                );
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArchivo(codEmpresa: number, nombreArchivo: string) {
        try {
            const payload = {
                codEmpresa,
                nombreArchivo
            };

            await ArchivoHelper.hardDelete(URL_ARCHIVO_BASE64, payload);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertArchivo(codEmpresa: number, archivoB64: string) {
        try {
            const payload = {
                codEmpresa,
                archivo: archivoB64
            };

            const { data: { data: respIngArchivo } } = await ArchivoHelper.insert(URL_ARCHIVO_BASE64, payload);

            return respIngArchivo.nombreArchivo;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza Matriz proveedor
     * ingresa y actualiza cum matriz proveedor detalle
     * ingresa y actualiza cum matriz proveedor control
     * ingresa matriz proveedor historico
     * actualiza proveedor
     * actualiza persona 
     * @param req 
     * @returns codMatriz
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        let datosExistePersona = null,
            pasoPersona = 0;

        const codMatriz = Number(req.params.codMatriz);
        const codModulo = Number(req.header('codModulo'));
        const codOpcion = Number(req.header('codOpcion'));

        const { 
            persona, 
            proveedor, 
            matrizProveedor, 
            arrObjIngDetalleMatriz,
            arrObjActDetalleMatriz,
            arrObjElimDetalleMatriz,
            arrObjElimControlMatriz,
            arrObjActControlMatriz,
            arrObjIngControlMatriz
        } = req.body as CumMatrizProveedorUpdateInterface;

        const { 
            codPersona, 
            numIdentificacion, 
            tipoIdentificacion, 
            razonSocial, 
            nombreComercial,
            nombres,
            apellidos} = persona;
        const { codEmpresa, codProveedor } = proveedor;
        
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
                    throw error;
                } 

                try {

                    const { codPersona, ...payloadPersona  } = persona;

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                    pasoPersona = 1;

                } catch (error) {
                    throw error;
                }

                const vtsProveedorModel  = proveedor as CxpProveedoresModel;
            
                await new CxpProveedorComponent().update(
                    cnxTran,
                    codEmpresa,
                    codProveedor,
                    vtsProveedorModel
                );
               
                let nombreRazonSocial =  razonSocial || nombreComercial;
                if(tipoIdentificacion !== 'R')
                    nombreRazonSocial = `${nombres} ${apellidos}`;

                const payloadMatriz = matrizProveedor as CumMatrizProveedorModel;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
                payloadMatriz.codProveedor = codProveedor;
            
                await new CumMatrizProveedorComponent().updateByCodMatriz(
                    cnxTran,
                    codMatriz,
                    payloadMatriz
                );

                if(arrObjIngDetalleMatriz.length > 0)
                    await this.insertArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjIngDetalleMatriz
                    );

                if(arrObjActDetalleMatriz.length > 0)     
                    await this.updateArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjActDetalleMatriz
                    );

                if(arrObjElimDetalleMatriz.length > 0)   
                    await this.harDeleteArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjElimDetalleMatriz
                    );

                if(arrObjIngDetalleMatriz.length > 0)
                    await this.insertArrObjControles(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjIngControlMatriz
                    );

                if(arrObjActControlMatriz.length > 0)
                    await this.updateArrObjControles(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjActControlMatriz
                    );

                if(arrObjElimControlMatriz.length > 0)   
                    await this.harDeleteArrObjMatrizControl(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjElimControlMatriz
                    );
                
                await this.insertMatrizHistorico(
                    cnxTran,
                    codEmpresa,
                    codMatriz,
                    codModulo,
                    codOpcion
                );

                return {
                    codMatriz
                }
                
            } catch (error) {
                if (pasoPersona === 1){

                    const payloadPersona = {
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
                    };

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                }

                for(const control of arrObjIngControlMatriz){
                    if(control.isInserted){
                        await this.hardDeleteArchivo(codEmpresa, control.adjunto);
                    }
                }

                throw error;
            } 
        });
    }

    private async updateArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrActObjDetalle: CumMatrizProveedorDetalleProcesoInterface[],
    ) {
        try {

            for(const det of arrActObjDetalle){
                det.codMatriz = codMatriz;

                const objCond: CumMatrizProveedorDetalleUpdateCondInterface = {
                    codMatriz,
                    codSeccion: det.codSeccion,
                    secDetalle: det.secDetalle
                };

                await new CumMatrizProveedorDetalleComponent().updateByCods(
                    cnx,
                    objCond,
                    det
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async harDeleteArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrObjElimDetalle: any[],
    ) {
        try {

            for(const det of arrObjElimDetalle){

                const objCond: CumMatrizProveedorDetalleUpdateCondInterface = {
                    codMatriz,
                    ...det
                };

                await new CumMatrizProveedorDetalleComponent().hardDelete(
                    cnx,
                    objCond,
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async harDeleteArrObjMatrizControl(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjElimControl: number[],
    ) {
        try {

            for(const codControl of arrObjElimControl){

                const [ control ] = await new CumMatrizProveedorControlesComponent().getByCodMatrizAndCodControl(
                    cnx,
                    codMatriz,
                    codControl
                );

                if(control && control.adjunto)
                    this.hardDeleteArchivo(codEmpresa, control.adjunto);

                await new CumMatrizProveedorControlesComponent().hardDelete(
                    cnx,
                    codMatriz,
                    codControl
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertMatrizHistorico(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        codModulo: number,
        codOpcion: number
    ) {
        try {

            let secHistorico = 1;
            
            const [ matrizHistorico ] = await new CumMatrizProveedorHistoricoComponent().getMaxSecHistorico(
                cnx,
                codMatriz
            );

            if(matrizHistorico)
                secHistorico = matrizHistorico?.secHistorico + 1;

                let archivoPdf = await axios
                .get(
                `${URL_MS_ARCHIVO}${URL_GENERAR_PDF}?tipoReporte=pdf&idReporte=${COD_REPORTE_MATRIZ_PROVEEDOR}&codEmpresa=${codEmpresa}&codMatriz=${codMatriz}&base64=1`,
                { 
                    headers: { Authorization : `Bearer ${ global.token }`,
                        codModulo,
                        codOpcion
                    }
                }  
                )
                .then((res)=>res.data)
                .catch((err)=>err.response.data);

                if (archivoPdf === null) throw("Error al generar archivo");
                        
                if (archivoPdf==undefined) throw new Error("Error al generar archivo");
                    
                const responseFile = await axios.post(
                    `${URL_MS_ARCHIVO}${URL_GUARDAR_PDF}`,
                    {
                        codEmpresa,    
                        "archivo":`data:application/pdf;base64,${archivoPdf.archivo}`
                    },
                    { 
                        headers: { Authorization : `Bearer ${ global.token }`,
                        codModulo,
                        codOpcion
                        }
                    }
                );
                if (!responseFile) throw new Error("Sin respuesta del servicio de archivos");    
                if (!responseFile.data.data.nombreArchivo) throw new Error("Sin respuesta del servicio de archivos - nombreArchivo");    

            const payloadMatrizHistorico: CumMatrizProveedorHistoricoProcesoInterface = {
                codMatriz,
                secHistorico,
                rutaArchivo: '',
                estado: "A"
            };

            await new CumMatrizProveedorHistoricoComponent().insert(
                cnx, 
                payloadMatrizHistorico
            );

            return true;

        } catch (error) {
            throw error;
        }
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}