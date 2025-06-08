import { DESCRIPCION_MOV_BANCARIO, DESCRIPCION_MOV_BANCARIO_FACTURA } from '../../../globals/bancos/mensajes';
import { 
    COD_MONEDA_DOLAR, 
    CXC_COD_MOTIVO_MOV_FACTURA_VENTAS, 
    COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ, 
    COD_TIPO_MOV_CHEQUES, 
    COD_TIPO_MOV_NOT_CREDITO_BCO, 
    COD_TIPO_PERSONA_CLIENTE 
} from '../../../globals/configuracion/environment';
import { OBSERVACION_DOC_COBRAR_CHEQUE } from '../../../globals/cuentas-por-cobrar/mensajes';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { BanMovBancarioCabProcesoAnticipoInterface } from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { BanMovBancarioDetProcesoInterface } from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxcCancelacionCabDatosAdicInterface, 
    CxcCancelacionCabProcesoInterface, 
    CxcCancelacionDetDatosAdicInterface 
} from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionCab.interface';
import { CxcCancelacionDetProcesoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionDet.interface';
import { CxcControlDepositoDatosAdicInterface, CxcControlDepositoProcesoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcControlDeposito.interface';
import { 
    CxcDocCobrarChequeInterface, 
    CxcDocCobrarNotaCreditoInterface, 
} from '../../../interfaces/cuentas-por-cobrar/cxcDocCobrar.interface';
import BanMovBancarioCabComponent from '../../bancos/movimientos-bancarios-cab/component';
import BanMovBancarioDetComponent from '../../bancos/movimientos-bancarios-det/component';
import CxcCancelacionCabComponent from '../../cuentas-por-cobrar/cancelacion-cab/component';
import CxcCancelacionDetComponent from '../../cuentas-por-cobrar/cancelacion-det/component';
import CxcControlDepositoComponent from '../../cuentas-por-cobrar/control-deposito/component';
import CxcDocCobrarComponent from '../../cuentas-por-cobrar/doc-cobrar/component';
import { CxcCuotaMovimientoClavesInterface, CxcCuotaMovimientoNotaCreditoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCuotaMovimiento.interface';
import CxcCuotaMovimientoComponent from '../../cuentas-por-cobrar/cuota-movimiento/component';
import { CxpFormaPagoVentasEnum } from '../../../enum/cxpFormaPagoEnum';
import { CxcAnticipoCancelacionInterface, CxcAnticipoFormaPagoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcAnticipo.interface';
import SegBancoComponent from '../../bancos/bancos/component';
import BanCuentasBancariasComponent from '../../bancos/cuentas-bancarias/component';
import { URL_CLIENTE } from '../../../globals/ventas/urlEndpoints';
import VentasHelper from '../../../helpers/ventasHelper';

export default class CobroAbonoController {

    async insertCancelacionCab(
        cnx: CnxInterface,
        payload: CxcAnticipoCancelacionInterface,
        datosAdic: CxcCancelacionCabDatosAdicInterface
    ) {
        try {
            const {
                codEmpresa,
                codCliente,
                total,
                fecEmision,
                codCabTransaccion
            } = payload;

            const payloadCabCancelacion: CxcCancelacionCabProcesoInterface = {
                codEmpresa,
                codCliente,
                cancelo          : total,
                valorEfectivo    : total,
                valorPagar       : total,
                fecCancelacion   : new Date(`${ fecEmision } 00:00:00`),
                estCabCancelacion: 'A',
                codCabTransaccion,
                ...datosAdic
            };

            const codCabCancelacion = await new CxcCancelacionCabComponent().insert(cnx, payloadCabCancelacion);

            return codCabCancelacion;
        } catch (error) {
            throw error;
        }
    }

    async insertArrObjCancelacionDet(
        cnx: CnxInterface,
        datosAdicCab: CxcCancelacionDetDatosAdicInterface,
        arrObjFormasPago: CxcAnticipoFormaPagoInterface[]
    ) {
        try {
            const cxcCancelacionDetComponent = new CxcCancelacionDetComponent();

            let codDetCancelacion = 1;

            for (const formaPago of arrObjFormasPago) {
                const {
                    codFormaPago,
                    codBanco,
                    codMaestroBancos,
                    codDocumento,
                    numDocumento,
                    abono,
                    baseImpuesto,
                    tipoPagoTarjeta
                } = formaPago;

                const codBancoFormaPago = (codFormaPago === CxpFormaPagoVentasEnum.TransferenciaBancaria 
                    || codFormaPago === CxpFormaPagoVentasEnum.Deposito)
                    ? codMaestroBancos
                    : codBanco;

                const numDocumentoFormaPago = (codFormaPago === CxpFormaPagoVentasEnum.NotaCredito)
                    ? numDocumento
                    : codDocumento;

                const codDocCobrarFormaPago = (codFormaPago === CxpFormaPagoVentasEnum.NotaCredito)
                    ? codDocumento
                    : null;

                const numDocRelacionado = (codFormaPago === CxpFormaPagoVentasEnum.Retencion)
                    ? numDocumento
                    : null;

                const payload: CxcCancelacionDetProcesoInterface = {
                    ...datosAdicCab,
                    codDetCancelacion,
                    codFormaPago: String(codFormaPago),
                    codBanco    : codBancoFormaPago,
                    abono,
                    numDocumento: numDocumentoFormaPago,
                    codDocCobrar: codDocCobrarFormaPago,
                    numDocRelacionado,
                    baseImpuesto,
                    tipoPagoTarjeta
                };

                await cxcCancelacionDetComponent.insert(cnx, payload);
                codDetCancelacion++;
            }
            
            return true;
        } catch (error) {
            throw error;
        }       
    }

    async insertFormasPagoControlDepositos(
        cnx: CnxInterface,
        datosAdicCancelacion: CxcCancelacionDetDatosAdicInterface,
        datosAdicControlDepos: CxcControlDepositoDatosAdicInterface,
        arrObjFormasPago: CxcAnticipoFormaPagoInterface[]
    ) {
        try {
            const cxcControlDepositoComponent = new CxcControlDepositoComponent();

            const {
                codEmpresa,
                codCabCancelacion,
                fecDocumento
            } = datosAdicCancelacion;

            const {
                codCliente,
                codCobrador,
                codCaja
            } = datosAdicControlDepos;

            for (const formaPago of arrObjFormasPago) {
                const {
                    secDetalle,
                    codFormaPago,
                    codDocumento,
                    codBanco,
                    abono,
                    codCuenta
                } = formaPago;

                const payload: CxcControlDepositoProcesoInterface = {
                    codEmpresa,
                    codCabCancelacion,
                    codDetCancelacion: secDetalle,
                    codFormaPago,
                    codDocumento,
                    codBanco,
                    fecDocumento,
                    codCliente,
                    monto            : abono,
                    codCobrador,
                    estDeposito      : 'P',
                    estConfirmacion  : 'P',
                    codCuenta,
                    codCaja
                };

                await cxcControlDepositoComponent.insert(cnx, payload);
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    async insertFormasPagoDocsCobrarCheque(
        cnx: CnxInterface,
        datosAdic: CxcAnticipoCancelacionInterface,
        arrObjFormasPago: CxcAnticipoFormaPagoInterface[]
    ) {
        try {
            const cxcDocCobrarComponent = new CxcDocCobrarComponent();

            const {
                codEmpresa,
                codSucursal,
                codCliente,
                codVendedor,
                fecEmision
            } = datosAdic;

            const fecDocumento = String(fecEmision);
            
            let numInvocAntSecuencia = 1;
            
            for (const formaPago of arrObjFormasPago) {
                const {
                    codDocumento,
                    codBanco,
                    abono
                } = formaPago;

                const [datosBanco] = await new SegBancoComponent().getByCodBanco(
                    cnx,
                    codEmpresa, 
                    codBanco
                )

                if (!datosBanco)
                    throw new Error(NO_EXISTE_REGISTRO(`banco: ${ codBanco }`));
                    
                const payload: CxcDocCobrarChequeInterface = {
                    codEmpresa,
                    codTipoMov           : COD_TIPO_MOV_CHEQUES,
                    secMovimientoBancario: 1,
                    codCliente,
                    observacion          : OBSERVACION_DOC_COBRAR_CHEQUE(codDocumento, datosBanco.nomBanco),
                    codVendedor,
                    valorIni             : abono,
                    total                : abono,
                    abono                : 0,
                    saldo                : abono,
                    numIngreso           : codDocumento,
                    motivo               : CXC_COD_MOTIVO_MOV_FACTURA_VENTAS,
                    fecDocumento,
                    estDocCobrar         : 'A',
                    codBanco,
                    numDocumento         : codDocumento,
                    codCabTransaccion    : null,
                    estPago              : 'P',
                    fecVencimiento       : fecDocumento,
                    codSucursal
                };

                await cxcDocCobrarComponent.insertTransaccion(
                    cnx, 
                    payload,
                    numInvocAntSecuencia
                );

                numInvocAntSecuencia++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    async insertFormasPagoMovsBancarios(
        cnx: CnxInterface,
        datosAdic: CxcAnticipoCancelacionInterface,
        arrObjFormasPago: CxcAnticipoFormaPagoInterface[]
    ) {
        try {
            const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
            const banMovBancarioDetComponent = new BanMovBancarioDetComponent();

            const { 
                codEmpresa,
                serieFact,
                numFactura,
                codCliente,
                fecEmision,
                codSucursal 
            } = datosAdic;

            let numInvocAntSecuencia = 0;
            
            for (const formaPago of arrObjFormasPago) {
                const {
                    codMaestroBancos,
                    codBanco,
                    abono,
                    codDocumento
                } = formaPago;

                const  [datosMaestroBanco] = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                    cnx,
                    codEmpresa,
                    codMaestroBancos
                )

                if (!datosMaestroBanco)
                    throw new Error(NO_EXISTE_REGISTRO(`maestro banco: ${ codMaestroBancos }`));
                
                const { data: { data: datosCliente }} = await VentasHelper.getByCod(
                    URL_CLIENTE,
                    codEmpresa,
                    codCliente
                );

                const { 
                    razonSocial, 
                    nombres, 
                    apellidos,
                    codCuenta: codCuentaCliente
                } = datosCliente;

                const nomCliente       : string = razonSocial || `${ nombres } ${ apellidos }`;

                const numFacturaCliente: string | null = (serieFact && numFactura)
                    ? `${ serieFact }-${ numFactura }`
                    : null;

                const descripcionMovimiento: string | null = numFacturaCliente
                    ? DESCRIPCION_MOV_BANCARIO_FACTURA(
                        codCliente, 
                        nomCliente,
                        numFacturaCliente)
                    : DESCRIPCION_MOV_BANCARIO(
                        codCliente, 
                        nomCliente);

                const payload: BanMovBancarioCabProcesoAnticipoInterface = {
                    codEmpresa,
                    codMaestroBancos,
                    codTipoMov           : COD_TIPO_MOV_NOT_CREDITO_BCO,
                    fecMovimiento        : String(fecEmision),
                    nroCuentaBancaria    : String(datosMaestroBanco.cuentaBancaria),
                    codBanco,
                    codBeneficiario      : codCliente,
                    codMoneda            : COD_MONEDA_DOLAR,
                    tipoBeneficiario     : COD_TIPO_PERSONA_CLIENTE,
                    valorMovimiento      : abono,
                    descripcionMovimiento,
                    codCabTransaccion    : null,
                    estVerificado        : 'S',
                    codRubroBanco        : COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ,
                    estChequeDia         : 'S',
                    codSucursal,
                    estMovimiento        : 'A',
                    numComprobanteEgreso : null,
                    tipoCheque           : 'PP',
                    estEfectividad       : 'N',
                    estConciliacion      : 'N',
                    estCheque            : 'EM',
                    numNota              : codDocumento,
                    codModulo            : global.codModulo,
                    codOpcion            : null
                };

                const codMovBancos = await banMovBancarioCabComponent.insertTransaccion(
                    cnx,
                    payload,
                    numInvocAntSecuencia
                );

                const payloadDet: BanMovBancarioDetProcesoInterface = {
                    codEmpresa,
                    codMovBancos,
                    secDetalleBancos: 1,
                    codCuenta       : codCuentaCliente,
                    monto           : null,
                    montoh          : abono
                };

                await banMovBancarioDetComponent.insertTransaccion(cnx, payloadDet);
                numInvocAntSecuencia++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    async updateFormasPagoDocsCobrarNotaCredito(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjFormasPago: CxcAnticipoFormaPagoInterface[]
    ) {
        try {
            const cxcDocCobrarComponent       = new CxcDocCobrarComponent();
            const cxcCuotaMovimientoComponent = new CxcCuotaMovimientoComponent();

            for (const formaPago of arrObjFormasPago) {
                const { codDocumento, abono: actualAbono } = formaPago;

                const [ datosDocCobrar ] = await cxcDocCobrarComponent.getByCodDocCobrar(
                    cnx,
                    codEmpresa,
                    codDocumento
                );

                const { saldo, abono } = datosDocCobrar;

                const nuevoSaldo = saldo - actualAbono;
                const nuevoAbono = abono + actualAbono;

                let payload: CxcDocCobrarNotaCreditoInterface               = null;
                let payloadCuotaMov: CxcCuotaMovimientoNotaCreditoInterface = null;

                if (nuevoSaldo === 0) {
                    payload = {
                        abono       : nuevoAbono,
                        saldo       : nuevoSaldo,
                        estDocCobrar: 'C',
                        estPago     : 'T'
                    };

                    payloadCuotaMov = {
                        abono  : nuevoAbono,
                        saldo  : nuevoSaldo,
                        estPago: 'T'
                    };
                } else {
                    payload = {
                        abono: nuevoAbono,
                        saldo: nuevoSaldo
                    };

                    payloadCuotaMov = {
                        abono: nuevoAbono,
                        saldo: nuevoSaldo
                    };
                }
                
                await cxcDocCobrarComponent.updateNotaCredito(
                    cnx,
                    codEmpresa,
                    codDocumento,
                    payload
                );

                const clavesCuotaMov: CxcCuotaMovimientoClavesInterface = {
                    codEmpresa,
                    codDocCobrar: codDocumento,
                    secCuota    : 1
                };

                await cxcCuotaMovimientoComponent.updateNotaCredito(
                    cnx,
                    clavesCuotaMov,
                    payloadCuotaMov
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

}