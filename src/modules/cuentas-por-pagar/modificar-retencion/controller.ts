import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CxpModificarRetencionComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { 
    CxpModificarRetencionActualInterface, 
    CxpModificarRetencionGeByCodInterface, 
    CxpModificarRetencionGetAllInterface, 
    CxpModificarRetencionProcesoInterface, 
    CxpModificarRetencionPtoEmisionInterface, 
    VtsPuntoEmisionUpdateSecSiguienteInterface
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpModificarRetencion.interface";
import { EntityManager } from "typeorm";
import VentasHelper from '../../../helpers/ventasHelper';
import { 
    URL_CAJERO_GET_BY_COD_USUARIO, 
    URL_PUNTO_EMISION_GET_BY_TIPO_COMPROBANTE_AND_COD_CAJERO, 
    URL_PUNTO_EMISION_UPDATE_SEC_SIGUIENTE 
} from "../../../globals/ventas/urlEndpoints";
import CxpMovimientoComponent from "../movimiento/component";
import ConPeriodoContableComponent from "../../contabilidad/cierre-apertura-periodo-cont/component";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import ConAsientoContableCabComponent from "../../contabilidad/asiento-contable-cab/component";
import ConAsientoContableDetComponent from "../../contabilidad/asiento-contable-det/component";
import { 
    ConAsientoContableDetCuentaCondInterface, 
    ConAsientoContableDetUpdateTxtDetalleInterface, 
} from "../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface";
import CxpRetencionMovimientoComponent from "../retencion-movimiento/component";
import { CxpRetMovCondicionesInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpRetMovimientos.interface";
import {
    ASIGNAR_PUNTO_VENTA_PARA_MODIFICACION, 
    MOVIMIENTO_MAYORIZADO, 
    NO_EXISTE_PERIODO_CONTABLE, 
    NUMERO_RETENCION_EN_USO,
    PERIODO_CONTABLE_CERRADO, 
 } from "../../../globals/cuentas-por-pagar/mensajes";
import { COD_TIPO_RET_IMPUESTO_RENTA } from "../../../globals/configuracion/environment";

export default class CxpModificarRetencionController implements ControllerInterface {
   
   /**
     * @description Lista retenciones por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpModificarRetencionGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpModificarRetencionComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista retenciones por cod movimiento y sec retencion
     * @param req
     * @returns object
     */
     async getByCodMovimientoAndCodSecRetencion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload        = req.query as unknown as CxpModificarRetencionGeByCodInterface;
            
            const {
                codEmpresa,
                codMovimiento,
                codSecRetencion
            } = payload;
            
            const [ datos ] = await new CxpModificarRetencionComponent().getByCodMovimientoAndCodSecRetencion(
                cnx,
                codEmpresa,
                codMovimiento,
                codSecRetencion
            );

            if(!datos)
                throw new Error(NO_EXISTE_REGISTRO('retencion'));
                
            return datos;
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

   /**
     * @description Actualiza retencion
     * actualiza det transaccion
     * @param req 
     * @returns codTipoImpuesto
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codMovimiento = Number(req.params.codMovimiento);

                const body = req.body as CxpModificarRetencionProcesoInterface;

                const codUsuario = global.usuarioSistema.codUsuario;

                const {
                    codCabTransaccion,
                    codSecRetencion,
                    glosa,
                } = body;

                body.codEmpresa = codEmpresa;
                body.codMovimiento = codMovimiento;
              
                const { data: { data: datosCajero }} = await VentasHelper.getByCod(
                    URL_CAJERO_GET_BY_COD_USUARIO,
                    codEmpresa,
                    codUsuario
                );

                if(!datosCajero)
                    throw new Error(ASIGNAR_PUNTO_VENTA_PARA_MODIFICACION);

                const params = {
                    codEmpresa,
                    codCajero : datosCajero.codCajero,
                    codTipoComprobanteVentas: COD_TIPO_RET_IMPUESTO_RENTA
                };

                const { data: { data: datosPuntoEmision }} = await VentasHelper.getByQueryParams(
                    URL_PUNTO_EMISION_GET_BY_TIPO_COMPROBANTE_AND_COD_CAJERO,
                    params
                );

                if(!datosPuntoEmision)
                    throw new Error(NO_EXISTE_REGISTRO('punto emision'));

                const {
                    serie,
                    ptoFact,
                    secSiguiente,
                    codPtoVenta
                } = datosPuntoEmision[0];

                const [datosMov]= await new CxpMovimientoComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                const [datosPeriodo] = await new ConPeriodoContableComponent().getPeriodoActual(
                    cnxTran,
                    codEmpresa
                );
                
                if(!datosPeriodo)
                    throw new Error(NO_EXISTE_PERIODO_CONTABLE);
                
                if(datosMov.fecDocumento < datosPeriodo.fecIniPeriodo)
                    throw new Error(PERIODO_CONTABLE_CERRADO);

                const { txtParametro: dividendos } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnxTran,
                    codEmpresa,
                    'anexo_dividendos_accionistas'
                );

                const [datosRetencion]  = await new CxpModificarRetencionComponent().getByCodMovimientoAndCodSecRetencion(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    codSecRetencion
                );
                const objActual:CxpModificarRetencionActualInterface ={
                    codRetencion     :     datosRetencion.codRetencion,
                    nroSerieRetencion:     datosRetencion.nroSerieRetencion,  
                    secSiguiente     :     datosRetencion.secSiguiente, 
                    codCuenta        :     datosRetencion.codCuenta, 
                };

                const objPtoEmision: CxpModificarRetencionPtoEmisionInterface ={
                    codPtoVenta,
                    ptoFact,
                    secSiguiente,
                    serie
                };

                if(dividendos === 'N'){

                    const[datosAsiento]  = await new ConAsientoContableCabComponent().getByCodCabTransaccion(
                        cnxTran,
                        codEmpresa,
                        codCabTransaccion
                    );

                    if(datosAsiento.estMayorizacion === 'Si')
                        throw new Error(MOVIMIENTO_MAYORIZADO);

                    if(datosRetencion.glosa !== glosa){
                        const condiciones :ConAsientoContableDetUpdateTxtDetalleInterface = {
                            codEmpresa,
                            codCabTransaccion,
                            txtDetalle: glosa,
                            txtDetalleAnt: datosRetencion.glosa
                        };

                        await new ConAsientoContableDetComponent().updateTxtDetalle(
                            cnxTran,
                            condiciones
                        );
                    }
                }
                await this.updateRetencion(
                    cnxTran,
                    body,
                    objActual,
                    objPtoEmision
                );

                return {
                    codMovimiento
                };
                
            } catch (error) {
                throw error;
            } 
        });
    }

    private async updateRetencion(
        cnx: CnxInterface,
        cabRetencion: CxpModificarRetencionProcesoInterface,
        objRetActual: CxpModificarRetencionActualInterface,
        objPtoEmision: CxpModificarRetencionPtoEmisionInterface,
    ) {
        let pasoPuntoEmision = 0;
        const {
            codEmpresa,
            codMovimiento,
            codRetencion,
            codSecRetencion,
            glosa,
            nroSerieRetencion,
            codCabTransaccion,
            codCuenta
        } = cabRetencion;

        const {
            serie,
            ptoFact,
            secSiguiente,
            codPtoVenta
        } = objPtoEmision;

        try {

            if(objRetActual.nroSerieRetencion !== nroSerieRetencion){
                
                const [dtsRet]  = await new CxpModificarRetencionComponent().getByCodMovimientoAndNroSerieRetencion(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    nroSerieRetencion
                );
                if(dtsRet)
                    throw new Error(NUMERO_RETENCION_EN_USO);

                await new CxpRetencionMovimientoComponent().updateNroSerieRetencion(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    nroSerieRetencion
                );

                const nroSerieFinal = glosa.split('-')[2];

                if(objRetActual.secSiguiente === nroSerieFinal){
                    const newSiguiente = Number(secSiguiente) + 1
                    const ptEmision :VtsPuntoEmisionUpdateSecSiguienteInterface= {
                        serie,
                        ptoFact,
                        secSiguiente: String(newSiguiente)
                    };
                    const { data: { data: resPuntoEmision }} = await VentasHelper.updateWithTwoParams(
                        URL_PUNTO_EMISION_UPDATE_SEC_SIGUIENTE,
                        codEmpresa,
                        Number(codPtoVenta),
                        ptEmision
                    );
                    pasoPuntoEmision = 1;
                }

            }
            if(objRetActual.codRetencion !== codRetencion){

                const objCond:CxpRetMovCondicionesInterface = {
                    codEmpresa,
                    codMovimiento,
                    codSecRetencion
                };
                await new CxpRetencionMovimientoComponent().updateCodRetencion(
                    cnx,
                    objCond,
                    codRetencion
                );

                const objValorRet: ConAsientoContableDetCuentaCondInterface={
                    codEmpresa,
                    codCabTransaccion,
                    codCuenta: objRetActual.codCuenta
                };
                
                await new ConAsientoContableDetComponent().updateCodCuenta(
                    cnx,
                    objValorRet,
                    codCuenta
                );

            }
            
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
                    Number(codPtoVenta),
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