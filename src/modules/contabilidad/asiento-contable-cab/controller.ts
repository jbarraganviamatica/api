import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { EntityManager } from 'typeorm';
import { 
    ConAsientoContableIngresarInterface,
    LibAsientoContableIngresarInterface, 
    ConAsientoContableGetAllInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import { ConCabTransaccionModel } from '../../../entities/conCabTransaccionModel';
import { ConDetTransaccionModel } from '../../../entities/conDetTransaccionModel';
import { ConTipoMovimientoModel } from '../../../entities/conTipoMovimientoModel';
import { ConAsientoContableControllerLib } from "@viamatica/mv3-lib-asientos-contables";
import { DESCUADRE_SUMATORIA_ASIENTO, NO_ANULA_ASIENTO_AUTOMATICO } from '../../../globals/financiero/mensajes';
import ConAsientoContableCabComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { 
    LibAsientoContableAnularInterface, 
    ConAsientoContableActualizarInterface, 
    LibAsientoContableActualizarInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { TIPO_ASIENTO_CONTABLE_MANUAL } from '../../../globals/configuracion/environment';
import { ConAsientoContableAnularInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';

export default class ConAsientoContableCabController implements ControllerInterface {
    
    /**
     * @description Lista asientos contables por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConAsientoContableGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConAsientoContableCabComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista asientos contables por cod turno ptv
     * @param req 
     * @returns array
     */
    async getAllByCodTurnoPtv(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTurnoPtv       = Number(req.params.codTurnoPtv);

            return new ConAsientoContableCabComponent().getAllByCodTurnoPtv(
                cnx,
                codEmpresa,
                codTurnoPtv
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista asiento contable por cod cab transaccion
     * @param req 
     * @returns object
     */
    async getByCodTransaccion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCabTransaccion = req.params.codCabTransaccion;

            const [ datosAsientoContable ] = await new ConAsientoContableCabComponent().getByCodCabTransaccion(
                cnx,
                codEmpresa,
                codCabTransaccion
            );
            
            if(!datosAsientoContable)
                throw new Error(NO_EXISTE_REGISTRO('asiento contable'));
                
            return datosAsientoContable;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa asiento contable cab y det
     * @param req 
     * @returns object
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                let objRequest = req.body;

                const payload = objRequest as ConAsientoContableIngresarInterface;

                payload.cabecera.tipoAsientoContable = TIPO_ASIENTO_CONTABLE_MANUAL;
                payload.cabecera.codModulo           = global.codModulo;
                payload.cabecera.codOpcion           = global.codOpcion;
                payload.cabecera.codUsuarioIng       = global.usuarioSistema.codUsuario;

                const { cabecera } = payload;
                const { 
                    totMonedaLocalDebito,
                    totMonedaLocalCredito
                } = cabecera;

                if(totMonedaLocalDebito !== totMonedaLocalCredito)
                    throw new Error(DESCUADRE_SUMATORIA_ASIENTO);

                const objAsientoContable: LibAsientoContableIngresarInterface = {
                    payload,
                    SegSucursalParametroModelMS: SegSucursalParametroModel,
                    ConCabTransaccionModelMS   : ConCabTransaccionModel,
                    ConDetTransaccionModelMS   : ConDetTransaccionModel,
                    ConTipoMovimientoModelMS   : ConTipoMovimientoModel
                };

                const { codCabTransaccion } = await new ConAsientoContableControllerLib().insert(cnxTran, objAsientoContable);

                return {
                    codCabTransaccion
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    /**
     * @description Actualiza asiento contable cab y det
     * @param req 
     * @returns object
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                let objRequest = req.body;

                const payload = objRequest as ConAsientoContableActualizarInterface;

                payload.cabecera.codModulo     = global.codModulo;
                payload.cabecera.codOpcion     = global.codOpcion;
                payload.cabecera.codUsuarioAct = global.usuarioSistema.codUsuario;

                const { cabecera } =  payload;

                const { 
                    totMonedaLocalDebito,
                    totMonedaLocalCredito
                } = cabecera;

                if(totMonedaLocalDebito !== totMonedaLocalCredito)
                    throw new Error(DESCUADRE_SUMATORIA_ASIENTO);

                const objAsientoContable: LibAsientoContableActualizarInterface = {
                    payload,
                    ConCabTransaccionModelMS: ConCabTransaccionModel,
                    ConDetTransaccionModelMS: ConDetTransaccionModel
                };

                const { codCabTransaccion } = await new ConAsientoContableControllerLib().update(cnxTran, objAsientoContable);

                return {
                    codCabTransaccion
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    /**
     * @description Actualiza glosa de asiento contable
     * @param req 
     * @returns object
     */
    async updateGlosa(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCabTransaccion = req.params.codCabTransaccion;
            const glosa             = req.body.glosa;
            
            await new ConAsientoContableCabComponent().updateGlosa(
                cnx,
                codEmpresa,
                codCabTransaccion,
                glosa
            );

            return {
                codCabTransaccion
            };
        } catch (error) {
            throw error;
        }
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Anula asiento contable cab y det, tipo Manual
     * @param req 
     * @returns object
     */
    anular(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa        = Number(req.params.codEmpresa);
                const codCabTransaccion = req.params.codCabTransaccion;
                const codUsuarioAnu     = global.usuarioSistema.codUsuario;

                const [ datosAsientoContable ] = await new ConAsientoContableCabComponent().getByCodCabTransaccion(
                    cnx,
                    codEmpresa,
                    codCabTransaccion
                );
                
                if (datosAsientoContable.tipoAsientoContable !== 'M')
                    throw new Error(NO_ANULA_ASIENTO_AUTOMATICO);

                const payload: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion,
                    codUsuarioAnu
                };

                const objAsientoContable: LibAsientoContableAnularInterface = {
                    payload,
                    SegSucursalParametroModelMS: SegSucursalParametroModel,
                    ConCabTransaccionModelMS   : ConCabTransaccionModel,
                    ConDetTransaccionModelMS   : ConDetTransaccionModel,
                    ConTipoMovimientoModelMS   : ConTipoMovimientoModel
                };

                const { asientoAnulacion } = await new ConAsientoContableControllerLib().anular(cnxTran, objAsientoContable);

                return {
                    codCabTransaccion,
                    asientoAnulacion
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
}