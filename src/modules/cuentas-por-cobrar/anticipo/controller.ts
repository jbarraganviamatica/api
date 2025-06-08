import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { CxcAnticipoProcesoInterface, CxcAnticipoCancelacionInterface } from '../../../interfaces/cuentas-por-cobrar/cxcAnticipo.interface';
import { CxcDocCobrarProcesoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcDocCobrar.interface';
import { 
    COD_MONEDA_DOLAR, 
    COD_TIPO_MOV_CANCEL_CLIENTES, 
    COD_TIPO_MOV_NOT_CREDITO_CXC, 
    CXC_COD_MOTIVO_MOV_ANTICIPO_CLIENTES 
} from '../../../globals/configuracion/environment';
import CxcDocCobrarComponent from '../doc-cobrar/component';
import { OBSERVACION_DOC_COBRAR_ANTICIPO } from '../../../globals/cuentas-por-cobrar/mensajes';
import { ConAsientoContableCabProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { ConTipoAsientoContableEnum } from '../../../enum/conAsientoContableEnum';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import { CxcCancelacionCabDatosAdicInterface, CxcCancelacionDetDatosAdicInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionCab.interface';
import CobroAbonoController from '../cobro-abono/controller';
import { GLOSA_ASIENTO_CONTABLE_ANTICIPO } from '../../../globals/ventas/mensajes';
import { CxpFormaPagoVentasEnum } from '../../../enum/cxpFormaPagoEnum';
import { CxcControlDepositoDatosAdicInterface } from '../../../interfaces/cuentas-por-cobrar/cxcControlDeposito.interface';
import { URL_CLIENTE } from '../../../globals/ventas/urlEndpoints';
import VentasHelper from '../../../helpers/ventasHelper';

export default class CxcAnticipoController {
    
    async insertAnticipo(
        cnx: CnxInterface,
        payload: CxcAnticipoProcesoInterface,
        numInvocAntSecuencia: number
    ) {
            try {
                const asientoContableCab = this.buildAsientoContableCabFormaPago(payload);
                const asientoContableDet = await this.buildAsientoContableDetFormasPago(cnx, payload);
                
                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnx,
                    asientoContableCab,
                    asientoContableDet,
                    numInvocAntSecuencia
                );

                const codDocCobrar = await this.insertDocCobrar(
                    cnx,
                    payload,
                    codCabTransaccion
                );
                
                const codCabCancelacion = await this.insertCancelacion(
                    cnx,
                    payload,
                    codCabTransaccion,
                    codDocCobrar
                );

                await this.insertFormasPago(
                    cnx,
                    payload,
                    codDocCobrar,
                    codCabCancelacion
                );

                return {
                    codDocCobrar,
                    codCabCancelacion
                };
            } catch (error) {
                throw error;
            }
    }
    
    private buildAsientoContableCabFormaPago(payload: CxcAnticipoProcesoInterface) {
        try {
            const {
                codEmpresa,
                codSucursal,
                codDepartamento,
                total,
                fecha,
                codCliente,
                nomCliente,
                descripcion
            } = payload;

            const codModulo     = global.codModulo;
            const codOpcion     = global.codOpcion;
            const codUsuarioIng = global.usuarioSistema.codUsuario;

            const cabecera: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov           : COD_TIPO_MOV_CANCEL_CLIENTES,
                codModulo,
                tipoAsientoContable  : ConTipoAsientoContableEnum.Automatico,
                estGrabadoCompleto   : 'A',
                codMoneda            : COD_MONEDA_DOLAR,
                totMonedaLocalDebito : total,
                totMonedaLocalCredito: total,
                codSucursal,
                codDepartamento,
                fecEmision           : fecha,
                glosa                : GLOSA_ASIENTO_CONTABLE_ANTICIPO(
                    codCliente,
                    nomCliente,
                    descripcion
                ),
                codOpcion,
                codCabTransaccion    : null,
                codUsuarioIng,
                beneficiario         : null
            };

            return cabecera;            
        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableDetFormasPago(
        cnx: CnxInterface,
        payload: CxcAnticipoProcesoInterface
    ) {
        try {
            const {
                codEmpresa,
                codCliente,
                total,
                arrFormasPago
            } = payload;

            const { data: { data: datosCliente }} = await VentasHelper.getByCod(
                URL_CLIENTE,
                codEmpresa,
                codCliente
            );
            
            const { codCuentaAnticipo } = datosCliente; 

            let arrDetAsiento: ConAsientoContableDetProcesoInterface[] = [];

            for (const formaPago of arrFormasPago) {
                const { codCuenta, abono } = formaPago;

                arrDetAsiento.push({
                    codCuenta,
                    valMonedaLocalDebito : abono,
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                });
            }

            arrDetAsiento.push({
                codCuenta            : codCuentaAnticipo,
                valMonedaLocalDebito : 0,
                valMonedaLocalCredito: total,
                txtDetalle           : null,
                codCentroCosto       : null,
                estDeducible         : null
            });

            return arrDetAsiento;
        } catch (error) {
            throw error;
        }
    }

    private async insertDocCobrar(
        cnx: CnxInterface,
        payload: CxcAnticipoProcesoInterface,
        codCabTransaccion: string
    ) {
        try {
            const {
                codEmpresa,
                codSucursal,
                codCliente,
                nomCliente,
                total,
                fecha,
                descripcion
            } = payload;

            const payloadDocCobrar: CxcDocCobrarProcesoInterface = {
                codEmpresa,
                codCabFactura        : null,
                codCabTransaccion,
                codSucursal,
                codTipoMov           : COD_TIPO_MOV_NOT_CREDITO_CXC,
                codCliente,
                observacion          : OBSERVACION_DOC_COBRAR_ANTICIPO(
                    codCliente,
                    nomCliente,
                    descripcion
                ),
                codVendedor          : null,
                valorIni             : total,
                valorIva             : 0,
                total,
                abono                : 0,
                saldo                : total,
                numIngreso           : null,
                motivo               : CXC_COD_MOTIVO_MOV_ANTICIPO_CLIENTES,
                fecDocumento         : fecha,
                fecVencimiento       : fecha,
                estDocCobrar         : 'A',
                estPago              : '',
                estIva               : '',
                porcIva              : 0,
                puntoEmision         : null,
                puntoVenta           : null,
                numSecuencia         : null,
                secMovimientoBancario: 1
            };

            const codDocCobrar = await new CxcDocCobrarComponent().insertTransaccion(
                cnx, 
                payloadDocCobrar,
                0
            );

            return codDocCobrar;
        } catch (error) {
            throw error;
        }
    } 

    private async insertCancelacion(
        cnx: CnxInterface,
        payload: CxcAnticipoProcesoInterface,
        codCabTransaccion: string,
        codDocCobrar: string
    ) {
        try {
            const cobroAbonoController = new CobroAbonoController();

            const {
                codEmpresa,
                codCliente,
                total,
                fecha,
                codSucursal,
                codCobrador,
                codCaja,
                descripcion,
                arrFormasPago
            } = payload;

            const payloadAnticipoCancelacion: CxcAnticipoCancelacionInterface = {
                codEmpresa,
                codSucursal,
                codCliente,
                total,
                fecEmision: fecha,
                codCabTransaccion
            };

            const datosAdicCabCancelacion: CxcCancelacionCabDatosAdicInterface = {
                codSucursal,
                codDocCobrar,
                codCobrador,
                codCaja,
                descripcion,
                codNccSaldofavor: codDocCobrar
            };
            
            const codCabCancelacion = await cobroAbonoController.insertCancelacionCab(
                cnx,
                payloadAnticipoCancelacion,
                datosAdicCabCancelacion
            );

            const datosAdicDetCancelacion: CxcCancelacionDetDatosAdicInterface = {
                codEmpresa,
                codCabCancelacion,
                fecDocumento: fecha,
                codDocCobrar: codDocCobrar,
                total
            };

            await cobroAbonoController.insertArrObjCancelacionDet(
                cnx,
                datosAdicDetCancelacion,
                arrFormasPago
            );

            return codCabCancelacion;
        } catch (error) {
            throw error;
        }
    }

    private async insertFormasPago(
        cnx: CnxInterface,
        payload: CxcAnticipoProcesoInterface,
        codDocCobrar: string,
        codCabCancelacion: string
    ) {
        try {
            const cobroAbonoController = new CobroAbonoController();

            const {
                codEmpresa,
                codSucursal,
                fecha,
                total,
                codCliente,
                codCobrador,
                codCaja,
                arrFormasPago
            } = payload;

            const arrObjControlDeposito = arrFormasPago.filter((elem) => {
                return (
                    elem.codFormaPago === CxpFormaPagoVentasEnum.Cheque
                    || elem.codFormaPago === CxpFormaPagoVentasEnum.Efectivo
                    || elem.codFormaPago === CxpFormaPagoVentasEnum.TarjetaCredito
                    || elem.codFormaPago === CxpFormaPagoVentasEnum.TarjetaDebito
                );
            });

            if (arrObjControlDeposito.length > 0) {
                const datosAdicCancelacionDet: CxcCancelacionDetDatosAdicInterface = {
                    codEmpresa,
                    codCabCancelacion,
                    fecDocumento: fecha,
                    codDocCobrar,
                    total
                };
                
                const datosAdicControlDepos: CxcControlDepositoDatosAdicInterface = {
                    codCliente,
                    codCobrador,
                    codCaja
                };

                await cobroAbonoController.insertFormasPagoControlDepositos(
                    cnx,
                    datosAdicCancelacionDet,
                    datosAdicControlDepos,
                    arrObjControlDeposito
                );
            }

            const payloadAnticipoCancelacion: CxcAnticipoCancelacionInterface = {
                codEmpresa,
                codSucursal,
                codCliente,
                total,
                fecEmision: fecha
            };

            const arrObjDocCobrarCheque = arrFormasPago.filter((elem) => elem.codFormaPago === CxpFormaPagoVentasEnum.Cheque);
                
            if (arrObjDocCobrarCheque.length > 0) {
                await cobroAbonoController.insertFormasPagoDocsCobrarCheque(
                    cnx,
                    payloadAnticipoCancelacion,
                    arrObjDocCobrarCheque
                );
            }
            
            const arrObjMovBancario = arrFormasPago.filter((elem) => {
                return (
                    elem.codFormaPago === CxpFormaPagoVentasEnum.TransferenciaBancaria
                    || elem.codFormaPago === CxpFormaPagoVentasEnum.Deposito
                );
            });

            if (arrObjMovBancario.length > 0) {
                await cobroAbonoController.insertFormasPagoMovsBancarios(
                    cnx,
                    payloadAnticipoCancelacion,
                    arrObjMovBancario
                );
            }

            const arrObjDocCobrarNotaCredito = arrFormasPago.filter((elem) => elem.codFormaPago === CxpFormaPagoVentasEnum.NotaCredito);

            if (arrObjDocCobrarNotaCredito.length > 0) {
                await cobroAbonoController.updateFormasPagoDocsCobrarNotaCredito(
                    cnx,
                    codEmpresa,
                    arrObjDocCobrarNotaCredito
                )
            };
        } catch (error) {
            throw error;
        }
    }  

}