import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizEmpleadoComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_GENERAR_PDF, URL_GUARDAR_PDF, URL_PERSONA_FIDUNEGOCIO, URL_RELACION_PERSONA } from '../../../globals/seguridad/urlEndpoints';
import { RelacionPersonaProcesoInterface } from '../../../interfaces/seguridad/relacionPersona.interface';
import { COD_REPORTE_MATRIZ_EMPLEADO, COD_TIPO_PERSONA_EMPLEADO, URL_MS_ARCHIVO } from '../../../globals/configuracion/environment';
import NominadHelper from '../../../helpers/nominaHelper';
import { URL_EMPLEADO } from '../../../globals/nomina/urlEndpoints';
import { CumMatrizEmpleadoModel } from '../../../entities/cumMatrizEmpleadoModel';
import CumMatrizEmpleadoDetalleComponent from '../matriz-empleado-detalle/component';
import { CumMatrizEmpleadoGetAllInterface, CumMatrizEmpleadoInsertInterface, CumMatrizProveedorUpdateInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizEmpleado.interface';
import { CumMatrizEmpleadoDetalleProcesoInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizEmpleadoDetalle.interface';
import CumMatrizEmpleadoHistoricoComponent from '../matriz-empleado-historico/component';
import { CumMatrizEmpleadoHistoricoProcesoInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizEmpleadoHistorico.interface';
import { RolEmpleadoUpdateInterface } from '../../../interfaces/financiero/nomina/rolEmpleado.interface';
import axios from 'axios';

export default class CumMatrizEmpleadoController implements ControllerInterface {
    
    /**
     * @description Lista Matriz Empleado por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumMatrizEmpleadoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumMatrizEmpleadoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar Matriz empleado por cod matriz 
     * @param req 
     * @returns object
     */
    async getByCodMatriz(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codMatriz        = Number(req.params.codMatriz);

            const [ datos ] = await new CumMatrizEmpleadoComponent().getByCodMatriz(
                cnx,
                codMatriz
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('matriz empleado'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Matriz empleado
     * ingresa cum matriz empleado
     * ingresa cum detalle matriz
     * (opcional) actualiza persona 
     * (opcional) ingresa relacion persona
     * (opcional) ingresa empleado
     * @param req 
     * @returns codMatriz
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        let datosExistePersona = null,
            datosExisteEmpleado = null,
            pasoPersona = 0,
            pasoRelacionPersona = 0,
            pasoEmpleado = 0,
            codEmpleadoAux = null

        const { 
            persona, 
            empleado, 
            arrObjDetalleMatriz, 
        } = req.body as CumMatrizEmpleadoInsertInterface;

        const { 
            codPersona, 
            numIdentificacion, 
            tipoIdentificacion, 
            razonSocial, 
            nombres, 
            apellidos,
            nombreComercial
        } = persona;
        const { codEmpresa, codEmpleado } = empleado;
        codEmpleadoAux = codEmpleado;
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

                    await SeguridadHelper.updatePersona(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                    pasoPersona = 1;

                } catch (error) {
                    throw error;
                }

                try {

                    const { data: { data: respExisteEmpleado } } = await NominadHelper.getByCods(
                        URL_EMPLEADO,
                        codEmpresa,
                        codPersona
                    );
                    datosExisteEmpleado = respExisteEmpleado;

                } catch (error) {
                    throw error;
                }

                if(datosExisteEmpleado){
                    const { codEmpresa, codEmpleado, ...datosEmpleado } = empleado;
                    await NominadHelper.update(
                        URL_EMPLEADO,
                        codEmpresa,
                        codEmpleado,
                        {codPersona, ...datosEmpleado}
                    );
                }else{
                    await this.insertRelacionPersona(
                        codEmpresa, 
                        codPersona, 
                        COD_TIPO_PERSONA_EMPLEADO
                    );
                    pasoRelacionPersona = 1;

                    try {
                        empleado.codPersona = codPersona;
                        const { codEmpleado, ...payloadEmpleado } = empleado;

                        const { data: { data: respEmpleado } } = await NominadHelper.insert(
                            URL_EMPLEADO,
                            payloadEmpleado
                        );
                        codEmpleadoAux = respEmpleado?.codEmpleado;
                        pasoEmpleado = 1;
                    } catch (error) {
                        throw error;
                    }
                }

                let nombreRazonSocial =  razonSocial || nombreComercial;
                if(tipoIdentificacion !== 'R')
                    nombreRazonSocial = `${nombres} ${apellidos}`;
                
                const payloadMatriz = new CumMatrizEmpleadoModel;
                payloadMatriz.codEmpresa = codEmpresa;
                payloadMatriz.codPersona = codPersona;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
                payloadMatriz.tipoIdentificacion = tipoIdentificacion;
                payloadMatriz.codCargo = empleado.codCargo;
                payloadMatriz.estado = 'A';
                payloadMatriz.fecNacimiento = new Date(`${persona.fechaNacimiento} 00:00:00`);
                payloadMatriz.codEmpleado = codEmpleadoAux;

                const codMatriz = await new CumMatrizEmpleadoComponent().insert(
                    cnxTran,
                    payloadMatriz
                );

                await this.insertArrObjMatrizDetalle(
                    cnxTran,
                    codMatriz,
                    arrObjDetalleMatriz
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
                if (pasoRelacionPersona === 1)
                    await this.hardDeleteRelacionPersona(
                        codEmpresa,
                        codPersona,
                        COD_TIPO_PERSONA_EMPLEADO
                    );
                if(pasoEmpleado === 1)
                    await this.hardDeletePersonaEmpleado(
                        codEmpresa,
                        codEmpleadoAux
                    );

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

    private async insertArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrObjDetalle: CumMatrizEmpleadoDetalleProcesoInterface[]
    ) {
        try {

            for(const det of arrObjDetalle){
                det.codMatriz = codMatriz;
                await new CumMatrizEmpleadoDetalleComponent().insert(
                    cnx,
                    det
                );
            }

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

    private async hardDeletePersonaEmpleado(
        codEmpresa: number,
        codEmpleado: number,
    ) {
        try {
                
            await NominadHelper.hardDeleteByCods(URL_EMPLEADO, codEmpresa, codEmpleado);
    
            return true;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza Matriz empleado
     * actualiza cum matriz empleado
     * ingresa cum detalle matriz
     * actualiza cum detalle matriz
     * actualiza persona 
     * actualiza empleado
     * @param req 
     * @returns codMatriz
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        let datosExistePersona = null,
            datosEmpleado = null,
            pasoEmpleado = 0,
            pasoPersona = 0;

        const codMatriz = Number(req.params.codMatriz);
        const codModulo = Number(req.header('codModulo'));
        const codOpcion = Number(req.header('codOpcion'));
        
        const { 
            persona, 
            empleado, 
            arrObjIngDetalleMatriz,
            arrObjActDetalleMatriz,
            arrObjElimDetalleMatriz,
        } = req.body as CumMatrizProveedorUpdateInterface;

        const { 
            codPersona, 
            numIdentificacion, 
            tipoIdentificacion, 
            razonSocial, 
            nombreComercial,
            nombres,
            apellidos} = persona;
        const { codEmpresa, codEmpleado } = empleado;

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

                    await SeguridadHelper.updatePersona(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                    pasoPersona = 1;

                } catch (error) {
                    throw error;
                }

                try {

                    const { data: { data: respExisteEmpleado } } = await NominadHelper.getByCods(
                        URL_EMPLEADO,
                        codEmpresa,
                        codPersona
                    );
                    datosEmpleado = respExisteEmpleado;
                } catch (error) {
                    throw error;
                }

                try {
                    const { codEmpresa, codEmpleado, ...datosEmpleado } = empleado;
                    
                    await NominadHelper.update(
                        URL_EMPLEADO,
                        codEmpresa,
                        codEmpleado,
                        {
                            codPersona,
                            ...datosEmpleado
                        }
                    );
                    pasoEmpleado = 1;
                } catch (error) {
                    throw error;
                }

                let nombreRazonSocial =  razonSocial || nombreComercial;
                if(tipoIdentificacion !== 'R')
                    nombreRazonSocial = `${nombres} ${apellidos}`;
                
                const payloadMatriz = new CumMatrizEmpleadoModel;
                payloadMatriz.codEmpresa = codEmpresa;
                payloadMatriz.codPersona = codPersona;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
                payloadMatriz.tipoIdentificacion = tipoIdentificacion;
                payloadMatriz.codCargo = empleado.codCargo;
                payloadMatriz.estado = 'A';
                payloadMatriz.fecNacimiento = new Date(`${persona.fechaNacimiento} 00:00:00`);
                payloadMatriz.codEmpleado;

                await new CumMatrizEmpleadoComponent().updateByCodMatriz(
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

                if(pasoEmpleado === 1){
                    const payload: RolEmpleadoUpdateInterface = {
                        codCargo: datosEmpleado.codCargo,
                        codDepartamento: datosEmpleado.codDepartamento,
                        codPersona: datosEmpleado.codPersona,
                        codTipoSangre: datosEmpleado.codTipoSangre,
                        estEmpleado: datosEmpleado.estEmpleado,
                        sueldoBasico: datosEmpleado.sueldoBasico
                    }
                    await NominadHelper.update(
                        URL_EMPLEADO,
                        codEmpresa,
                        codEmpleado,
                        payload
                    );
                }

                throw error;
            } 
        });
    }

    private async updateArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrActObjDetalle: CumMatrizEmpleadoDetalleProcesoInterface[],
    ) {
        try {

            for(const det of arrActObjDetalle){
                det.codMatriz = codMatriz;
                await new CumMatrizEmpleadoDetalleComponent().update(
                    cnx,
                    codMatriz,
                    det.periodo,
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
        arrObjElimDetalle: number[],
    ) {
        try {

            for(const periodo of arrObjElimDetalle){

                await new CumMatrizEmpleadoDetalleComponent().hardDelete(
                    cnx,
                    codMatriz,
                    periodo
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
            
            const [ matrizHistorico ] = await new CumMatrizEmpleadoHistoricoComponent().getMaxSecHistorico(
                cnx,
                codMatriz
            );

            if(matrizHistorico)
                secHistorico = matrizHistorico?.secHistorico + 1;

            let archivoPdf = await axios
        .get(
        `${URL_MS_ARCHIVO}${URL_GENERAR_PDF}?tipoReporte=pdf&idReporte=${COD_REPORTE_MATRIZ_EMPLEADO}&codEmpresa=${codEmpresa}&codMatriz=${codMatriz}&base64=1`,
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

            const payloadMatrizHistorico: CumMatrizEmpleadoHistoricoProcesoInterface = {
                codMatriz,
                secHistorico,
                rutaArchivo: responseFile.data.data.nombreArchivo,
                estado: "A"
            };

            await new CumMatrizEmpleadoHistoricoComponent().insert(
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