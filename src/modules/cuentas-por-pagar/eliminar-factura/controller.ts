import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpEliminarFacturaComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { 
    CxpEliminarFacturaGetAllInterface, 
    CxpEliminarFacturaObjRetencionInterface 
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpEliminarFactura.interface";
import { EntityManager } from "typeorm";
import CxpMovimientoComponent from "../movimiento/component";
import AsientoContableHelper from "../../../helpers/asientoContableHelper";
import { ConAsientoContableAnularInterface } from "../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface";
import { CxpMovimientosModel } from "../../../entities/cxpMovimientosModel";
import CxpCuotaMovimientoComponent from "../cuota-movimiento/component";
import { CxpCuotaMovimientoModel } from "../../../entities/cxpCuotaMovimientoModel";
import CxpRetencionMovimientoComponent from "../retencion-movimiento/component";
import { URL_PUNTO_EMISION, URL_PUNTO_EMISION_UPDATE_SEC_SIGUIENTE } from "../../../globals/ventas/urlEndpoints";
import VentasHelper from "../../../helpers/ventasHelper";
import { VtsPuntoEmisionUpdateSecSiguienteInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpModificarRetencion.interface";
import CxpAbonoCuotaComponent from "../abono-cuota/component";
import { NO_PUEDE_ANULAR_PAGOS_REALIZADOS } from "../../../globals/cuentas-por-pagar/mensajes";
import { SRI_COD_TIPO_COMPROBANTE_LC } from "../../../globals/configuracion/environment";

export default class CxpEliminarFacturaController implements ControllerInterface {
    
    /**
     * @description Lista facturas eliminadas por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpEliminarFacturaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpEliminarFacturaComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista factura eliminada por cod movimiento
     * @param req 
     * @returns object
     */
    async getByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            const [ datosDocProveedor ] = await new CxpEliminarFacturaComponent().getByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (!datosDocProveedor)
                throw new Error(NO_EXISTE_REGISTRO('eliminar factura'));
                
            return datosDocProveedor;
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    update(req: Request){
        throw new Error("Method not implemented.");
    }

    /**
     * @description Anula asiento contable,
     *  actualiza cxp movimiento, cxp cuota mov
     *  actualiza cxp ret movimientos y punto venta
     * @param req 
     * @returns object
     */
    eliminar(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa    = Number(req.params.codEmpresa);
                const codMovimiento = Number(req.params.codMovimiento);
                const codUsuario    = global.usuarioSistema.codUsuario;

                const cuotaMov = await new CxpAbonoCuotaComponent().getAllByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                )

                if(cuotaMov.length > 0)
                    throw new Error(NO_PUEDE_ANULAR_PAGOS_REALIZADOS);

                const [datosMov] = await new CxpMovimientoComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                const {
                    codTipoComprobante,
                    codCabTransaccion,
                    numMovimiento,
                    codPuntoVentaLc
                } = datosMov;

                const payload: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion: codCabTransaccion,
                    codUsuarioAnu: codUsuario
                };
                
                const datosAnular = await AsientoContableHelper.anular(cnxTran, payload);
               
                const cxpMovimientosModel = new  CxpMovimientosModel;
                cxpMovimientosModel.asientoAnulacion = datosAnular.asientoAnulacion;
                cxpMovimientosModel.estDocumento = 'I';
                cxpMovimientosModel.numMovimiento = `ELI-${numMovimiento}`;

                await new CxpMovimientoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    cxpMovimientosModel
                );
                
                await this.updateArrCuotaMov(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );
                
                const cabRetencion: CxpEliminarFacturaObjRetencionInterface = {
                    codEmpresa,
                    codMovimiento,
                    codPuntoVenta: codPuntoVentaLc,
                    codTipoComprobante,
                    numMovimiento
                }

                await this.updateRetencion(
                    cnxTran,
                    cabRetencion
                );

                return {
                    codMovimiento
                };
            } catch (error) {
                throw error;
            }
        });
    }

    private async updateArrCuotaMov(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
    ) {

        try {
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();
            const arrCuotaMov = await cxpCuotaMovimientoComponent.getAllByCodCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );
            const cxpCuotaMovimientoModel = new  CxpCuotaMovimientoModel;
            cxpCuotaMovimientoModel.estCuota = 'I';
            cxpCuotaMovimientoModel.estPagoCuota  = '';

            for(const cuotaMov of arrCuotaMov){
                cxpCuotaMovimientoModel.secCuota = cuotaMov.secCuota;
                await cxpCuotaMovimientoComponent.update(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    cxpCuotaMovimientoModel
                );
            };

            return true;
            
        } catch (error) {
            
            throw error;
        }
    }

    private async updateRetencion(
        cnx: CnxInterface,
        cabRetencion: CxpEliminarFacturaObjRetencionInterface,
    ) {
        let pasoPuntoEmision = 0;
        const {
            codEmpresa,
            codMovimiento,
            codPuntoVenta,
            numMovimiento,
            codTipoComprobante
        } = cabRetencion;
        
        let puntoEmision  = {
            secSiguiente: null,
            serie: null,
            ptoFact: null,
        };
        if(codPuntoVenta > 0 ){
            const { data: { data: datosPuntoEmision }} = await VentasHelper.getByCod(
                URL_PUNTO_EMISION,
                codEmpresa,
                codPuntoVenta
            );
            puntoEmision = datosPuntoEmision;
        }
        
        const {
            secSiguiente,
            serie,
            ptoFact,
        } = puntoEmision;

        try {

            const [datosRetMov] = await new CxpRetencionMovimientoComponent().getAllDocProveedorByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            const nroSerie = `ELI${datosRetMov.numRetencion}`;
            
            await new CxpRetencionMovimientoComponent().updateNroSerieRetencion(
                cnx,
                codEmpresa,
                codMovimiento,
                nroSerie
            );

            if(codTipoComprobante == SRI_COD_TIPO_COMPROBANTE_LC){

                const aux = String(secSiguiente -1);

                if(aux == numMovimiento){
                    const newSiguiente = Number(secSiguiente) - 1
                    const ptEmision :VtsPuntoEmisionUpdateSecSiguienteInterface= {
                        serie,
                        ptoFact,
                        secSiguiente: String(newSiguiente)
                    };
                    const { data: { data: resPuntoEmision }} = await VentasHelper.updateWithTwoParams(
                        URL_PUNTO_EMISION_UPDATE_SEC_SIGUIENTE,
                        codEmpresa,
                        codPuntoVenta,
                        ptEmision
                    );
                    pasoPuntoEmision = 1;
                }
            };
            
            return true;
            
        } catch (error) {
            if(pasoPuntoEmision != 0){
                const ptEmision:VtsPuntoEmisionUpdateSecSiguienteInterface = {
                    serie,
                    ptoFact,
                    secSiguiente: secSiguiente
                };
                const { data: { data: resPuntoEmision }} = await VentasHelper.updateWithTwoParams(
                    URL_PUNTO_EMISION_UPDATE_SEC_SIGUIENTE,
                    codEmpresa,
                    codPuntoVenta,
                    ptEmision
                );
            }
            throw error;
        }
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

}