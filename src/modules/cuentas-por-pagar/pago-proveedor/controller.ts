import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpPagoProveedorCabInterface,
    CxpPagoProveedorDetInterface, 
    CxpPagoProveedorGetAllInterface, 
    CxpPagoProveedorInsertInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoProveedor.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpPagoProveedorComponent from './component';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import CxpMovimientoComponent from '../movimiento/component';
import { 
    COD_MODULO_NOMINA, 
    SRI_COD_TIPO_COMPROBANTE_N_D, 
    SRI_COD_TIPO_COMPROBANTE_MEMO, 
    COD_TIPO_MOV_CHEQUE,
    COD_TIPO_PERSONA_EMPLEADO, 
    COD_TIPO_PERSONA_PROVEEDOR, 
    COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ,
    CXP_COD_FORMA_PAGO_CHEQUE
} from '../../../globals/configuracion/environment';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import { MOV_CON_IMPTO_GENERADO, MOV_CUOTA_CANCELADA } from '../../../globals/cuentas-por-pagar/mensajes';
import BanCuentasBancariasComponent from '../../bancos/cuentas-bancarias/component';
import { 
    BANCO_NO_NUM_CTA_BANCARIA, 
    BANCO_NO_SEC_NUM_CHEQUE, 
    NO_CHEQUES_PARA_USAR, 
    NUM_CHEQUE_YA_USADO } from '../../../globals/bancos/mensajes';
import BanMovBancarioCabComponent from '../../bancos/movimientos-bancarios-cab/component';
import BanChequeraComponent from '../../bancos/chequera/component';
import { BanChequeraClavesCtaBancInterface } from '../../../interfaces/financiero/bancos/banChequera.interface';
import CxpProveedorComponent from '../proveedor/component';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_PERSONA_GET_BY_COD_TIPO_PERSONA_AND_COD_ENTIDAD } from '../../../globals/seguridad/urlEndpoints';
import { BanMovBancariaProcesoInterface, BanMovBancariasClavesCabInterface } from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { BanControlChequeEstadoEnum } from '../../../enum/banControlChequeEnum';
import { BanMovBancariaProcesoDetInterface } from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import BanMovBancarioDetComponent from '../../bancos/movimientos-bancarios-det/component';
import { BanCtasBancariasPagoProveedorInterface } from '../../../interfaces/financiero/bancos/banCuentasBancarias.interface';
import { ConAsientoContableCabProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { ConTipoAsientoContableEnum } from '../../../enum/conAsientoContableEnum';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import { CxpAbonoCuotaProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAbonoCuota.interface';
import CxpAbonoCuotaComponent from '../abono-cuota/component';
import { CxpMovPagosProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovPagos.interface';
import CxpMovPagosComponent from '../mov-pagos/component';
import { CxpCuotaMovimientoClavesInterface, CxpCuotaMovimientoValoresCuotaInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import { CxpMovimientoNotaCreditoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import { CxpPagoProveedorTipoChequeEnum } from '../../../enum/cxpPagoProveedorEnum';
import CxpImptoMovimientoComponent from '../impto-movimiento/component';

export default class CxpPagoProveedorController implements ControllerInterface {
    
    /**
     * @description Listar pago proveedores por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpPagoProveedorGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpPagoProveedorComponent().getAllAvanzado(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza nro actual en caj bank chequera,
     *  ingresa asiento contable,
     *  ingresa movimiento bancario en caj bank movimiento bancos y caj bank det movimientos bancos,
     *  actualiza datos de NC, ND y Depos en caj bank maestro bancos,
     *  ingresa cxp mov pagos por cod movimiento,
     *  ingresa cxp abono cuota por cod movimiento,
     *  actualiza cxp cuota movimiento por cod movimiento y sec cuota,
     *  actualiza cxp movimiento por cod movimiento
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

                const { cabecera: cabPago, detalle: arrDetPago } = req.body as CxpPagoProveedorInsertInterface;

                if (arrDetPago.length === 0)
                    throw new Error(NO_TIENE_DETALLE('pago a proveedor'));
                
                const {
                    codEmpresa,
                    codTipoComprobante,
                    valorMovimiento
                } = cabPago;

                const [ { codMovimiento } ] = arrDetPago;

                const codCuentaMemo = await this.getCuentaMemo(
                    cnxTran, 
                    codEmpresa, 
                    codMovimiento
                );

                cabPago.codCuentaBeneficiario = codCuentaMemo ? codCuentaMemo : cabPago.codCuentaBeneficiario;

                await this.checkCuotas(
                    cnxTran,
                    codEmpresa,
                    valorMovimiento,
                    arrDetPago
                );

                if (codTipoComprobante === SRI_COD_TIPO_COMPROBANTE_MEMO) {
                    await this.checkImptoMovimiento(
                        cnxTran,
                        codEmpresa,
                        arrDetPago
                    );
                }

                const { 
                    codMovBancos, 
                    nroActualCheque,
                    numComprobanteEgreso,
                    codCabTransaccion
                } = await this.processEmisionCheque(cnxTran, cabPago);

                await this.processCancelacionCuotas(
                    cnxTran,
                    cabPago,
                    arrDetPago
                );

                return {
                    codMovBancos,
                    nroActualCheque,
                    numComprobanteEgreso,
                    codCabTransaccion
                };
            } catch (error) {
                throw error;
            }
        });  
    }
    
    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

    private async getCuentaMemo(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        try {
            const [ datosMovimiento ] = await new CxpMovimientoComponent().getByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (!datosMovimiento)
                throw new Error(NO_EXISTE_REGISTRO('movimiento'));
            
            const { codModulo: codModuloMov, codTipoComprobante: codTipoComprobanteMov } = datosMovimiento;

            let codCuentaMemo: number | null = null;

            if (codModuloMov === COD_MODULO_NOMINA && codTipoComprobanteMov != SRI_COD_TIPO_COMPROBANTE_N_D) {
                const { valParametro: prmCodCtaMemo } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_cuenta_memo'
                );

                codCuentaMemo = prmCodCtaMemo;
            }

            return codCuentaMemo;
        } catch (error) {
            throw error;
        }
    }

    private async checkCuotas(
        cnx: CnxInterface,
        codEmpresa: number,
        valorMovimiento: number,
        arrDetPago: CxpPagoProveedorDetInterface[]
    ) {
        try {
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();

            let acumSaldos      : number = 0,
                numCuotasPagadas: number = 0;

            for (const detPago of arrDetPago) {
                const { codMovimiento, secCuota } = detPago;

                const [ { saldo, estPagoCuota } ] = await cxpCuotaMovimientoComponent.getByCodMovimientoAndSecCuota(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    secCuota
                );

                acumSaldos += saldo;

                if (estPagoCuota === 'T')
                    numCuotasPagadas++;
            }

            if (acumSaldos < valorMovimiento || numCuotasPagadas > 0)
                throw new Error(MOV_CUOTA_CANCELADA);

            return true;
        } catch (error) {
            throw error;
        }   
    }

    private async processEmisionCheque(cnx: CnxInterface, cabPago: CxpPagoProveedorCabInterface) {
        try {
            const {  
                codEmpresa,
                codBanco,
                nroCuentaBancaria,
                nroTentativo,
                tipoBeneficiario,
                codBeneficiario,
                tipoCheque
            } = cabPago;

            let nroActual    : number = 0,
                nroSerieFinal: number = 0;
            let auxCodCabTransaccion: string;
            const segEmpresaParametroControllerLib = new SegEmpresaParametroControllerLib();

            const { txtParametro: prmNumChequeManual } = await segEmpresaParametroControllerLib.getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'param_num_cheque_manual'
            );

            if (prmNumChequeManual === 'S') {
                nroActual = nroTentativo;
            }

            const [ datosBanco ] = await new BanCuentasBancariasComponent().getByCodBancoAndNroCtaBancaria(
                cnx,
                codEmpresa,
                codBanco,
                nroCuentaBancaria
            );

            if (!datosBanco)
                throw new Error(BANCO_NO_NUM_CTA_BANCARIA);

            const {
                nroActual: regNroActual,
                nroSerieFinal: regNroSerieFinal,
                codMaestroBancos,
                codChequera,
                codCuenta: codCuentaMaestroBanco
            } = datosBanco;
            
            if (!regNroActual)
                throw new Error(BANCO_NO_SEC_NUM_CHEQUE);
            
            nroActual     = (nroActual === 0) ? regNroActual : nroActual;
            nroSerieFinal = regNroSerieFinal;
            
            const datosNumCheques = await new BanMovBancarioCabComponent().getAllChequesByCods(
                cnx,
                codEmpresa,
                nroActual,
                nroCuentaBancaria
            );

            if (datosNumCheques.length > 0)
                throw new Error(NUM_CHEQUE_YA_USADO);

            const condChequera: BanChequeraClavesCtaBancInterface = {
                codEmpresa,
                codMaestroBancos,
                codChequera,
                nroCuentaBancaria
            }
                
            await new BanChequeraComponent().updateNroActualByCods(
                cnx,
                condChequera,
                nroActual
            );

            const { nomBeneficiario, comentarioDetalle } = await this.getInfoBeneficiario(
                cnx,
                codEmpresa,
                tipoBeneficiario,
                codBeneficiario
            );

            if (nroActual > nroSerieFinal)
                throw new Error(NO_CHEQUES_PARA_USAR);
            
            cabPago.codMaestroBancos = codMaestroBancos;
            cabPago.nroActual        = nroActual;

            if (tipoCheque === CxpPagoProveedorTipoChequeEnum.ParaProveedor || tipoCheque === CxpPagoProveedorTipoChequeEnum.MotivosVarios) {
                const { cabAsiento, arrDetAsiento } = await this.buildAsientoContableTipoCheque(
                    cnx,
                    cabPago,
                    tipoCheque,
                    codCuentaMaestroBanco,
                    nomBeneficiario,
                    comentarioDetalle
                );
                
                const { codCabTransaccion, secMovimiento } = await AsientoContableHelper.insert(
                    cnx,
                    cabAsiento,
                    arrDetAsiento
                );
                auxCodCabTransaccion = codCabTransaccion;
                if (tipoCheque === CxpPagoProveedorTipoChequeEnum.ParaProveedor)
                    cabPago.codAsientoEfectividad = codCabTransaccion;
                else
                    cabPago.codCabTransaccion = codCabTransaccion;
                    
                cabPago.numComprobanteEgreso  = String(secMovimiento);
            }

            const codMovBancos = await this.insertCabMovBancario(cnx, cabPago);

            const condMovBancos: BanMovBancariasClavesCabInterface = {
                codEmpresa,
                codMovBancos
            };

            await this.insertDetMovBancario(
                cnx,
                cabPago,
                condMovBancos
            );
            
            await this.updateMaestroBanco(
                cnx,
                cabPago,
                datosBanco
            );

            return {
                codMovBancos,
                nroActualCheque     : nroActual,
                numComprobanteEgreso: cabPago.numComprobanteEgreso,
                codCabTransaccion   : auxCodCabTransaccion
            };
        } catch (error) {
            throw error;
        }
    }   

    private async getInfoBeneficiario(
        cnx: CnxInterface,
        codEmpresa: number,
        tipoBeneficiario: number,
        codBeneficiario: number
    ) {
        try {
            let nomBeneficiario  : string = '',
                comentarioDetalle: string = '';

            switch (tipoBeneficiario) {
                case COD_TIPO_PERSONA_PROVEEDOR:
                    const [ { 
                        razonSocial, 
                        nombres, 
                        apellidos 
                    } ] = await new CxpProveedorComponent().getByCodProveedor(
                        cnx,
                        codEmpresa,
                        codBeneficiario
                    );

                    nomBeneficiario = razonSocial ? razonSocial : `${ nombres } ${apellidos }`;
                    break;

                case COD_TIPO_PERSONA_EMPLEADO:
                    const query = {
                        codEmpresa,
                        codTipoPersona: COD_TIPO_PERSONA_EMPLEADO,
                        codEntidad    : codBeneficiario
                    };

                    const { data: { data: datosEmpleado } } = await SeguridadHelper.getByCodWithQueryParams(URL_PERSONA_GET_BY_COD_TIPO_PERSONA_AND_COD_ENTIDAD, query);

                    if (!datosEmpleado)
                        throw new Error(NO_EXISTE_REGISTRO('empleado'));
                    
                    nomBeneficiario   = datosEmpleado.nombreCompleto;
                    comentarioDetalle = `Pago a empleado ${ nomBeneficiario }`;
                    break;

                default:
                    break;
            }
            
            return {
                nomBeneficiario,
                comentarioDetalle
            };
        } catch (error) {
            throw error;
        }
    }

    private async insertCabMovBancario(cnx: CnxInterface, cabPago: CxpPagoProveedorCabInterface) {
        try {
            const { 
                codEmpresa,
                codSucursal,
                codBanco,
                nroCuentaBancaria,
                valorMovimiento,
                codMoneda,
                fecMovimiento,
                tipoCheque,
                tipoBeneficiario,
                codBeneficiario,
                paguese,
                concepto,
                codMaestroBancos,
                nroActual,
                codCabTransaccion,
                codAsientoEfectividad,
                numComprobanteEgreso
            } = cabPago;

            const payload: BanMovBancariaProcesoInterface = {
                codEmpresa,
                codTipoMov           : COD_TIPO_MOV_CHEQUE,
                fecMovimiento,
                codMaestroBancos,
                codRubroBanco        : COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ,
                codSucursal,
                estMovimiento        : 'A',
                estConciliacion      : 'N',
                valorMovimiento,
                descripcionMovimiento: concepto,
                codCuenta            : null, 
                nomBeneficiario      : paguese,
                nroCuentaBancaria    : String(nroCuentaBancaria),
                codBanco,
                codBeneficiario,
                codMoneda,
                tipoBeneficiario,
                tipoCheque,
                codModulo            : global.codModulo,
                codOpcion            : global.codOpcion,
                nroActual,
                estCheque            : BanControlChequeEstadoEnum.Emitido,
                codCabTransaccion,
                codAsientoEfectividad,
                numComprobanteEgreso,
                codPersona           : null,
                numPapeletaDeposito  : null,
                codCabTransaccionAnu : null,
                fechaEntregaCheque   : null,
                codAnticipo          : null,
                estVerificado        : null,
                estChequeDia         : null,
                estEfectividad       : (tipoCheque === CxpPagoProveedorTipoChequeEnum.ParaProveedor) ? 'S' : null,
                nomOtros             : null,
                numNota              : null
            };

            const codMovBancos = await new BanMovBancarioCabComponent().insertPagoProveedor(cnx, payload);  

            return codMovBancos;
        } catch (error) {
            throw error;
        }
    }

    private async insertDetMovBancario(
        cnx: CnxInterface,
        cabPago: CxpPagoProveedorCabInterface,
        condMovBancos: BanMovBancariasClavesCabInterface
    ) {
        try {
            const { codCuentaBeneficiario, valorMovimiento } = cabPago;

            const { codEmpresa, codMovBancos } = condMovBancos;

            const payload: BanMovBancariaProcesoDetInterface = {
                codEmpresa,
                codMovBancos,
                secDetalleBancos: 1,
                codCuenta       : codCuentaBeneficiario,
                monto           : valorMovimiento, 
                montoh          : 0,
                codCentroCosto  : null
            };

            await new BanMovBancarioDetComponent().insert(cnx, payload);
            
            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateMaestroBanco(
        cnx: CnxInterface,
        cabPago: CxpPagoProveedorCabInterface, 
        datosBanco: any
    ) {
        try {
            const { codEmpresa, codMaestroBancos } = cabPago;

            const { 
                saldoNotaCredito,
                cantNotaCredito,
                saldoNotaDebito,
                cantNotaDebito,
                saldoDeposito,
                cantDeposito
            } = datosBanco;
            
            const payload: BanCtasBancariasPagoProveedorInterface = {
                saldoNotaCredito,
                cantNotaCredito,
                saldoNotaDebito,
                cantNotaDebito,
                saldoDeposito,
                cantDeposito
            };

            await new BanCuentasBancariasComponent().update(
                cnx,
                codEmpresa,
                codMaestroBancos,
                payload
            );
        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableTipoCheque(
        cnx: CnxInterface,
        cabPago: CxpPagoProveedorCabInterface,
        tipoCheque: string,
        ...datosAdic: any[]
    ) {
        try {
            const { 
                codEmpresa,
                codTipoMovAsiento,
                tipoBeneficiario,
                codMoneda,
                valorMovimiento,
                codSucursal,
                codDepartamento,
                fecMovimiento,
                nroActual,
                concepto,
                codBeneficiario,
                codCuentaBeneficiario,
                paguese
            } = cabPago;

            const [
                codCuentaMaestroBanco,
                nomBeneficiario,
                comentarioDetalle
            ] = datosAdic;

            const segEmpresaParametroControllerLib = new SegEmpresaParametroControllerLib();

            const { txtParametro: prmFlagFormGlosa } = await segEmpresaParametroControllerLib.getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'flag_formato_glosa'
            );

            const glosaAsiento = prmFlagFormGlosa === 'S'
                ? `Cheque # ${ nroActual } por concepto de: ${ concepto } - cod. ${ codBeneficiario }`
                : `Cheque # ${ nroActual } por concepto de: ${ concepto }`;

            const { txtParametro: prmImpChequePaguese } = await segEmpresaParametroControllerLib.getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'impresion_cheque_paguese'
            );

            const beneficiarioAsiento = prmImpChequePaguese === 'S'
                ? paguese
                : nomBeneficiario;

            const cabAsiento: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov           : codTipoMovAsiento,
                codModulo            : Number(global.codModulo),
                tipoAsientoContable  : ConTipoAsientoContableEnum.Automatico,
                estGrabadoCompleto   : 'A',
                codMoneda,
                totMonedaLocalDebito : valorMovimiento,
                totMonedaLocalCredito: valorMovimiento,
                codSucursal,
                codDepartamento,
                fecEmision           : fecMovimiento,
                glosa                : glosaAsiento,
                codOpcion            : Number(global.codOpcion),
                codCabTransaccion    : null,
                beneficiario         : beneficiarioAsiento,
                codUsuarioIng        : global.usuarioSistema.codUsuario
            };

            let arrDetAsiento: ConAsientoContableDetProcesoInterface[] = [];

            let txtDetalle: string = '';
            
            if (tipoCheque === CxpPagoProveedorTipoChequeEnum.ParaProveedor) {
                txtDetalle = `${ concepto } con cheque ${ nroActual }`;
            } 
            else if (tipoCheque === CxpPagoProveedorTipoChequeEnum.MotivosVarios) {
                switch (tipoBeneficiario) {
                    case COD_TIPO_PERSONA_PROVEEDOR:
                        txtDetalle = `Cheque # ${ nroActual } a Proveedor ${ concepto }`;
                        break;
                
                    case COD_TIPO_PERSONA_EMPLEADO:
                        txtDetalle = `Cheque # ${ nroActual } ${ comentarioDetalle }`;
                        break;

                    default:
                        break;
                }
            }

            arrDetAsiento.push(
                {
                    codCuenta            : codCuentaBeneficiario,
                    valMonedaLocalDebito : valorMovimiento,
                    valMonedaLocalCredito: 0,
                    txtDetalle,
                    codCentroCosto       : null,
                    estDeducible         : null
                },
                {
                    codCuenta            : codCuentaMaestroBanco,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: valorMovimiento,
                    txtDetalle,
                    codCentroCosto       : null,
                    estDeducible         : null
                }
            );

            return {
                cabAsiento,
                arrDetAsiento
            };
        } catch (error) {
            throw error;
        }
    }

    private async processCancelacionCuotas(
        cnx: CnxInterface,
        cabPago: CxpPagoProveedorCabInterface,
        arrDetPago: CxpPagoProveedorDetInterface[]
    ) {
        try {
            const { codEmpresa, valorMovimiento } = cabPago;

            let saldoGenerado        = 0, 
                abonoGenerado        = 0, 
                valTotalPagar        = valorMovimiento,  
                esFinCiclo           = false,
                valorAcumAbono       = 0,
                numInvocAntSecuencia = 0;

            for (const detPago of arrDetPago) {
                if (esFinCiclo)
                    return;

                const {
                    codMovimiento,
                    secCuota,
                    saldo
                } = detPago;
                
                if (saldoGenerado === 0) {
                    saldoGenerado = valTotalPagar - saldo;
                    
                    switch (true) {
                        case (valTotalPagar === saldo):
                            abonoGenerado = valTotalPagar;
                            break;

                        case (valTotalPagar > saldo):
                            abonoGenerado = saldo;
                            break;

                        case (valTotalPagar < saldo):
                            abonoGenerado = valTotalPagar;
                            break;

                        default:
                            break;                        
                    }
                }
                else {
                    switch (true) {
                        case (saldoGenerado === saldo):
                            abonoGenerado = saldoGenerado;
                            saldoGenerado -= saldo;
                            break;

                        case (saldoGenerado > saldo):
                            saldoGenerado -= saldo;
                            break;

                        case (saldoGenerado < saldo && saldoGenerado > 0):
                            abonoGenerado = saldoGenerado;
                            saldoGenerado -= saldo;
                            break;

                        default:
                            break;
                    }
                }

                if (saldoGenerado <= 0) {
                    saldoGenerado = 0;
                    valTotalPagar = 0;
                    esFinCiclo    = true;
                }

                saldoGenerado = Number(saldoGenerado.toFixed(2));
                abonoGenerado = Number(abonoGenerado.toFixed(2));
                
                const secMovPago = await this.insertMovPagos(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    abonoGenerado,
                    numInvocAntSecuencia
                );

                await this.insertAbono(
                    cnx,
                    cabPago,
                    detPago,
                    abonoGenerado,
                    secMovPago
                );

                const condCuotaMovimiento: CxpCuotaMovimientoClavesInterface = {
                    codEmpresa,
                    codMovimiento,
                    secCuota
                };

                await this.updateValoresCuota(
                    cnx,
                    condCuotaMovimiento,
                    abonoGenerado
                );

                valorAcumAbono += abonoGenerado;
                numInvocAntSecuencia++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertMovPagos(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        ...datosAdic: any[]
    ) {
        try {
            const [ abonoGenerado, numInvocAntSecuencia ] = datosAdic;

            const payload: CxpMovPagosProcesoInterface = {
                codEmpresa,
                codFormaPago    : CXP_COD_FORMA_PAGO_CHEQUE,
                codMovimiento,
                codAnticipo     : 0,
                valorUsoAnticipo: abonoGenerado
            };

            const secMovPago = await new CxpMovPagosComponent().insert(
                cnx, 
                payload, 
                numInvocAntSecuencia
            );            

            return secMovPago;
        } catch (error) {
            throw error;
        }
    }

    private async insertAbono(
        cnx: CnxInterface,
        cabPago: CxpPagoProveedorCabInterface,
        detPago: CxpPagoProveedorDetInterface,
        ...datosAdic: any[]
    ) {
        try {
            const { 
                codEmpresa,
                fecMovimiento,
                esDobleTributacion,
                esPagoExtSujetoRetencion,
                tipoPago,
                codPais,
                codCabTransaccion
            } = cabPago;

            const {
                codMovimiento,
                secCuota,
                saldo,
            } = detPago;

            const [ abonoGenerado, secMovPago ] = datosAdic;

            const cxpAbonoCuotaComponent = new CxpAbonoCuotaComponent();

            const [ datosAbonoCuota ] = await cxpAbonoCuotaComponent.getMaxSecAbonoByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            const secAbono = datosAbonoCuota ? (datosAbonoCuota.secAbono + 1) : 1;

            const saldoActual = saldo - abonoGenerado;

            const payload: CxpAbonoCuotaProcesoInterface = {
                codEmpresa,
                secAbono,
                secCuota,
                codMovimiento,
                valorCuota       : saldo,
                abono            : abonoGenerado,
                saldo            : saldoActual,
                codFormaPago     : CXP_COD_FORMA_PAGO_CHEQUE,
                dobleTributacion : esDobleTributacion,
                pagoSujRetencion : esPagoExtSujetoRetencion,
                secMovPago,
                fecPago          : fecMovimiento,
                codCabTransaccion,
                estTipoPago      : tipoPago,
                codPaisPago      : codPais
            };

            await cxpAbonoCuotaComponent.insert(cnx, payload);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateValoresCuota(
        cnx: CnxInterface,
        condCuotaMovimiento: CxpCuotaMovimientoClavesInterface,
        abonoGenerado: number
    ) {
        try {
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();

            const {
                codEmpresa,
                codMovimiento,
                secCuota
            } = condCuotaMovimiento;
        
            const [ { 
                abono,
                saldo, 
                estCuota,
                estPagoCuota
            } ] = await cxpCuotaMovimientoComponent.getByCodMovimientoAndSecCuota(
                cnx,
                codEmpresa,
                codMovimiento,
                secCuota
            );

            if (estCuota === 'A' && (estPagoCuota === 'P' || estPagoCuota === null)) {
                let saldoGenerado = 0,
                    estPagoCuotaGenerado = '';

                saldoGenerado = (abonoGenerado === 0)
                    ? saldo
                    : Number((saldo - abonoGenerado).toFixed(2));

                estPagoCuotaGenerado = (saldoGenerado === 0) ? 'T' : 'P';

                const payload: CxpCuotaMovimientoValoresCuotaInterface = {
                    abono       : abono + abonoGenerado,
                    saldo       : saldoGenerado,
                    estPagoCuota: estPagoCuotaGenerado
                };

                await cxpCuotaMovimientoComponent.updateValoresCuota(
                    cnx, 
                    condCuotaMovimiento, 
                    payload
                );

                await this.updateMovimiento(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    abonoGenerado
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        abonoGenerado: number
    ) {
        try {
            const [ { saldoTotalCuotas } ] = await new CxpCuotaMovimientoComponent().getSaldoByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            const estPagoDocumento = ( (saldoTotalCuotas - abonoGenerado) === 0) 
                ? 'T' 
                : 'P';
                
            const payload: CxpMovimientoNotaCreditoInterface = {
                estPagoDocumento
            };

            await new CxpMovimientoComponent().updateNotaCredito(
                cnx,
                codEmpresa,
                codMovimiento,
                payload
            );

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async checkImptoMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        arrDetPago: CxpPagoProveedorDetInterface[] 
    ) {
        try {
            const cxpImptoMovimientoComponent = new CxpImptoMovimientoComponent();

            for (const detPago of arrDetPago) {
                const { codMovimiento } = detPago;

                const datosImptoMov = await cxpImptoMovimientoComponent.getByCodMovimiento(
                    cnx,
                    codEmpresa,
                    codMovimiento
                );

                if (datosImptoMov.length > 0)
                    throw new Error(MOV_CON_IMPTO_GENERADO(codMovimiento));
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

}