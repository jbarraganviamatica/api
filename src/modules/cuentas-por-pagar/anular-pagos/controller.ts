import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpAnularPagosComponent from './component';
import { 
    CxpAnulacionPagoCondicionesInterface, 
    CxpAnulacionPagoGetAllAnuladosInterface, 
    CxpAnulacionPagoGetAllInterface, 
    CxpAnulacionPagoProcesoInterface 
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionPago.interface";
import { EntityManager } from "typeorm";
import { CxpAbonoCuotaCondicionesInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAbonoCuota.interface";
import CxpAbonoCuotaComponent from "../abono-cuota/component";
import CxpMovPagosComponent from "../mov-pagos/component";
import BanMovBancarioCabComponent from "../../bancos/movimientos-bancarios-cab/component";
import ConAsientoContableCabComponent from "../../contabilidad/asiento-contable-cab/component";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import ConCierreContableComponent from "../../contabilidad/cierre-apertura-mensual/component";
import { 
    ASIENTO_MAYORIZADO_NO_POSEE_PERMISO, 
    NO_SE_PUEDE_ANULAR_MES_CERRADO, 
    PAGO_ANULADO, 
    PAGO_CONCILIADO 
} from "../../../globals/cuentas-por-pagar/mensajes";
import { CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS } from "../../../globals/configuracion/environment";


export default class CxpAnularPagosController implements ControllerInterface {
    
    /**
     * @description Lista anular pagos por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpAnulacionPagoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpAnularPagosComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista de pagos anulados por filtros
     * @param req 
     * @returns array
     */
    getAllPagosAnulados(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpAnulacionPagoGetAllAnuladosInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpAnularPagosComponent().getAllPagosAnulados(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    /**
     * @description Ingresa anulacion pago
     * actualiza cuota movimiento, cxp movimiento
     * actualiza anticipo, fondo cheque, bank movimiento caja 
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

                const payload = req.body as CxpAnulacionPagoProcesoInterface;
                const codUsuario = global.usuarioSistema.codUsuario;
                const {
                    codEmpresa,
                    codMovimiento,
                    secCuota,
                    secAbono,
                    codCabTransaccion,
                    valorAbono
                } = payload;

                const objCond: CxpAbonoCuotaCondicionesInterface = {
                    codEmpresa,
                    codMovimiento,
                    secCuota,
                    secAbono
                };

                const  [datosAbonoCuota] = await new CxpAbonoCuotaComponent().getTipoPagoByCondiciones(
                    cnxTran,
                    objCond
                );

                if(datosAbonoCuota){
                    const {
                        estTipoPago
                    } = datosAbonoCuota

                    if(estTipoPago == 'AN')
                        throw new Error(PAGO_ANULADO);
                };

                const datosMovPago = await new CxpMovPagosComponent().getAllByCodCabTransaccion(
                    cnxTran,
                    codEmpresa,
                    codCabTransaccion
                );

                for(const det of datosMovPago){
                    if(det.codFormaPago == CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS){
                        const  [datosMov] = await new BanMovBancarioCabComponent().getByCodCabTransaccion(
                            cnxTran,
                            codEmpresa,
                            codCabTransaccion
                        )
                        const {
                            estConciliacion
                        } = datosMov;

                        if(estConciliacion == 'S')
                            throw new Error(PAGO_CONCILIADO);
                        break;
                    }
                };

                const [cabAsiento] = await new ConAsientoContableCabComponent().getByCodCabTransaccion(
                    cnxTran,
                    codEmpresa,
                    codCabTransaccion
                );
                const {
                    fecEmision,
                    estMayorizacion
                } = cabAsiento;

                let paramFecAnulacion = 'N';
                const { txtParametro:fecAnulacion } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'param_fecha_anulacion_asiento'
                );
                if(fecAnulacion){
                    paramFecAnulacion = fecAnulacion;
                }
               
                const [cierreCont] = await new ConCierreContableComponent().getByAnioAndMes(
                    cnxTran,
                    codEmpresa,
                    new Date().getFullYear(),
                    new Date().getMonth() + 1
                );

                if(cierreCont.estado == 'C' && paramFecAnulacion == 'N')
                    throw new Error(NO_SE_PUEDE_ANULAR_MES_CERRADO);
                
                if(estMayorizacion == 'Si'){
                    const { txtParametro:permiso } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        'permiso_anular_mayorizado'
                    );
                    if(permiso == 'N')
                        throw new Error(ASIENTO_MAYORIZADO_NO_POSEE_PERMISO);
                }

                const fechaActual = new Date();

                const anio = fechaActual.getFullYear();
                const mes = (fechaActual.getMonth() + 1).toString().padStart(2, '0');
                const dia = fechaActual.getDate().toString().padStart(2, '0');

                const objCondiciones: CxpAnulacionPagoCondicionesInterface = {
                    codEmpresa,
                    codMovimiento,
                    secCuota,
                    secAbono,
                    codCabTransaccion,
                    codUsuario,
                    fecAsiento: `${anio}-${mes}-${dia}`,
                    valorAbono
                };
                await new CxpAnularPagosComponent().anularPago(
                    cnxTran,
                    objCondiciones
                );

                return {
                    codMovimiento
                }
                
            } catch (error) {
                throw error;
            }
        });
    }

    update(req: Request){
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

}