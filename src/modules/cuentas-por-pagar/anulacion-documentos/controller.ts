import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpAnulacionDocumentosComponent from './component';
import { CxpAnulacionDocumentosGetAllInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionDocumentos.interface';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { EntityManager } from 'typeorm';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import CxpFondoGarantiaComponent from '../fondo-garantia/component';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import { ConAsientoContableAnularInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { CxpMovimientoAnulacionDocAnularInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import CxpMovimientoComponent from '../movimiento/component';
import CxpRetencionMovimientoComponent from '../retencion-movimiento/component';
import { CxpCuotaMovimientoAnulacionDocInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import CxpImpEmbarqueMovComponent from '../embarque-mov/component';
import { 
    DOCUMENTO_ESTA_ASOCIADO_FONDO_GARANTIA, 
    DOCUMENTO_ESTA_ASOCIADO_PRESTAMO_EMPLEADO,
    DOCUMENTO_TIENE_ABONOS 
} from '../../../globals/cuentas-por-pagar/mensajes';

export default class CxpAnulacionDocumentosController implements ControllerInterface {
    
    /**
     * @description Lista anulacion documentos por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpAnulacionDocumentosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpAnulacionDocumentosComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Lista anulacion documento por cod movimiento
     * @param req 
     * @returns object
     */
     async getByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            const [ datos ] = await new CxpAnulacionDocumentosComponent().getByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('anulacion documento'));
                
            return datos;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza cuota movimiento, cxp movimiento
     * actualiza cxp retencion y embarque mov
     * actualiza con cab transaccion
     * @param req 
     * @returns object
     */
    async anular(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa        = Number(req.params.codEmpresa);
                const codMovimiento     = Number(req.params.codMovimiento);
                const codUsuario = global.usuarioSistema.codUsuario;

                const [datosMovimiento] = await new CxpAnulacionDocumentosComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                const {
                    codCabTransaccion,
                    codCabTransaccionPagoRet,
                    codEmbarque
                } = datosMovimiento;
                
                const { txtParametro:verificaDoc } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'param_verifica_viadoc'
                );

                const [datosAbono] = await new CxpAnulacionDocumentosComponent().getTotalAbonado(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                if(datosAbono.abonado > 0)
                    throw new Error(DOCUMENTO_TIENE_ABONOS);
                
                const [datosFondoGarantia] =  await new CxpFondoGarantiaComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                if(datosFondoGarantia)
                    throw new Error(DOCUMENTO_ESTA_ASOCIADO_FONDO_GARANTIA);

                const [datosPrestamo] = await new CxpAnulacionDocumentosComponent().getCountPrestamo(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                if(datosPrestamo > 0)
                    throw new Error(DOCUMENTO_ESTA_ASOCIADO_PRESTAMO_EMPLEADO);

                const asientoCont: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion: codCabTransaccion,
                    codUsuarioAnu: codUsuario
                };

                let asientoAnulacion = '';
                let codCabTranPagoRet = '';
                if(codCabTransaccion){
                    const { codCabTransaccion:codCabTran } = await AsientoContableHelper.anular(cnxTran, asientoCont);
                    asientoAnulacion = codCabTran;
                }

                if(codCabTransaccionPagoRet){
                    asientoCont.codCabTransaccion = codCabTransaccionPagoRet;
                    const { codCabTransaccion:codCabTran } = await AsientoContableHelper.anular(cnxTran, asientoCont,1);
                    codCabTranPagoRet = codCabTran;
                }

                const payloadAnular:CxpMovimientoAnulacionDocAnularInterface = {
                    codCabTransaccionPagoRet: codCabTranPagoRet,
                    asientoAnulacion
                }

                await new CxpMovimientoComponent().updateDocProveedor(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    payloadAnular
                );

                const datosRetencion = await new CxpRetencionMovimientoComponent().getAllDocProveedorByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                )
                if(datosRetencion.length > 0){
                    const nroSerieRetencion = `AN-${datosRetencion[0].numRetencion}`;
                    await new CxpRetencionMovimientoComponent().updateNroSerieRetencion(
                        cnxTran,
                        codEmpresa,
                        codMovimiento,
                        nroSerieRetencion
                    );
                }

                const payloadCuota:CxpCuotaMovimientoAnulacionDocInterface= {
                    estCuota: 'I',
                    estPagoCuota: ''
                }
                
                await new CxpCuotaMovimientoComponent().updateEstadoPagado(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    payloadCuota
                );
                const cxpMovimientosModel         = new CxpMovimientosModel;
                cxpMovimientosModel.estDocumento = 'I';

                await new CxpMovimientoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    cxpMovimientosModel
                );

                if(codEmbarque){
                    await new CxpImpEmbarqueMovComponent().updateEstado(
                        cnxTran,
                        codEmpresa,
                        codEmbarque,
                        'I'
                    );
                }

                return {
                    codMovimiento
                }
                
            } catch (error) {
                throw error;
            }
        });
    }

    insert(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

}
