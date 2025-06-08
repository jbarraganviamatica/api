import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    ConAsientoContableCxpPagosAbonosInterface, 
    CxpMovimientoActInterface, 
    CxpFormaPagoInterface, CxpPagosAbonosCabInterface, 
    CxpPagosAbonosDatosAdicFormaPagoInterface, 
    CxpPagosAbonosGetAllInterface, 
    CxpPagosAbonosProcesoInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagosAbonos.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpPagosAbonosComponent from './component';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import { CxpAbonoCuotaProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAbonoCuota.interface';
import CxpAbonoCuotaComponent from '../abono-cuota/component';
import CxpMovPagosComponent from '../mov-pagos/component';
import { CxpMovPagosProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovPagos.interface';
import CxpMovimientoComponent from '../movimiento/component';
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import { CxpCuotaMovimientoModel } from '../../../entities/cxpCuotaMovimientoModel';
import { 
    CANT_PAGO_NO_MAYOR_MENOR  
} from '../../../globals/financiero/mensajes';
import { 
    ConAsientoContableCabProcesoInterface, 
    ConAsientoContableCabTipoMovInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import { 
    COD_MONEDA_DOLAR, 
    COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ, 
    COD_TIPO_MOV_NOT_CREDITO_BCO, 
    COD_TIPO_PERSONA_EMPLEADO, 
    COD_TIPO_PERSONA_PROVEEDOR } from '../../../globals/configuracion/environment';
import { ConTipoAsientoContableEnum } from '../../../enum/conAsientoContableEnum';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import CxpProveedorComponent from '../proveedor/component';
import { CxpPagosAbonosTipoFormaPagoEnum } from '../../../enum/cxpPagosAbonosEnum';
import BanMovBancarioCabComponent from '../../bancos/movimientos-bancarios-cab/component';
import BanMovBancarioDetComponent from '../../bancos/movimientos-bancarios-det/component';
import BanCuentasBancariasComponent from '../../bancos/cuentas-bancarias/component';
import { BanMovBancariaProcesoInterface } from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { DESCRIPCION_MOV_BANCARIO_PAGOS_ABONOS } from '../../../globals/bancos/mensajes';
import { BanMovBancariaProcesoDetInterface } from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import { URL_PERSONA_GET_BY_COD_TIPO_PERSONA_AND_COD_ENTIDAD } from '../../../globals/seguridad/urlEndpoints';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { CxpMovimientoNotaCreditoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import { 
    CxpCuotaMovimientoClavesInterface, 
    CxpCuotaMovimientoValoresCuotaInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpAnticipoComponent from '../anticipo/component';
import { CxpAnticipoUpdateInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAnticipo.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class CxpPagosAbonosController implements ControllerInterface {
    
    /**
     * @description Listar pago abonos por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpPagosAbonosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpPagosAbonosComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Listar pago abonos aprobados por filtros
     * @param req 
     * @returns array
     */
     getAllAprobados(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpPagosAbonosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpPagosAbonosComponent().getAllAprobados(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingresa cxp abono cuota y mov pagos
     *  actualiza cxp movimientos y cuota movimiento 
     *  ingresa cxp control deposito (forma pago tarjeta credito),
     *  ingresa ban mov bancario (forma pago transf bancaria ),
     *  actualiza cxp anticipo (forma de pago anticipo),
     *  ingresa asiento contable de formas de pago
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
                const payload = req.body as CxpPagosAbonosProcesoInterface;
                const {
                    cabPagosAbonos,
                    arrObjFormasPago
                } = payload

                const {
                    codEmpresa,
                    abonoTotal,
                    codDepartamento,
                    codTipoAsiento,
                    arrObjActMovimiento,
                } = cabPagosAbonos

                if (arrObjActMovimiento.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrObjActMovimiento'));
                if (arrObjFormasPago.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrObjFormasPago'));

                const total = arrObjFormasPago.reduce((prev, current) => prev + current.abono, 0)
                
                if(total != abonoTotal)
                    throw new Error(CANT_PAGO_NO_MAYOR_MENOR );
                
                const glosa = await this.buildAsientoContableGlosa(
                    cnxTran,
                    cabPagosAbonos,
                    arrObjFormasPago
                )
               
                const tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface = {
                    codTipoMov: codTipoAsiento,
                    glosa
                };
    
                const datosAsientoContable = {
                    tipoMovimiento      : null,
                    codMotivoMov        : null,
                    codDepartamento,
                    realizaAsientoCostos: null
                }
    
                const asientoContableFacturaCab = this.buildAsientoContableCabFormaPago(
                    cabPagosAbonos, 
                    datosAsientoContable,
                    tipoMovAsientoContable
                );
                const asientoContableFormasPagoDet = await this.buildAsientoContableDetFormasPago(
                    cnx,
                    cabPagosAbonos,
                    arrObjFormasPago
                );
                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnxTran,
                    asientoContableFacturaCab,
                    asientoContableFormasPagoDet,
                    0
                );
               
                cabPagosAbonos.codCabTransaccion = codCabTransaccion

                await this.insertArrObjAbonoCuota(
                    cnxTran,
                    cabPagosAbonos,
                    arrObjFormasPago,
                    arrObjActMovimiento
                )

                await this.insertFormasPagoPagosAbonos(
                    cnx,
                    payload,
                );

                await this.updateArrObjMovimiento(
                    cnxTran,
                    codEmpresa,
                    arrObjActMovimiento
                )
               
                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        })
    }

    private async updateArrObjMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjActMovimiento : CxpMovimientoActInterface[]
    ) {
        try {

            for(const objMov of arrObjActMovimiento){
                const { codMovimiento, abono, saldo } = objMov

                const cxpMovimientosModel = new CxpMovimientosModel()
                const cxpCuotaMovimientoModel = new CxpCuotaMovimientoModel()
               
                if(saldo === 0){
                    cxpMovimientosModel.estPagoDocumento = 'T'
                    await new CxpMovimientoComponent().update(
                        cnx,
                        codEmpresa,
                        codMovimiento,
                        cxpMovimientosModel
                    )
                    cxpCuotaMovimientoModel.estPagoCuota = 'T'
                }
                cxpCuotaMovimientoModel.secCuota = objMov.cuota
                cxpCuotaMovimientoModel.abono = abono
                cxpCuotaMovimientoModel.saldo = saldo

                await new CxpCuotaMovimientoComponent().update(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    cxpCuotaMovimientoModel
                )
            }
            
            return true;
                   
        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableGlosa(
        cnx: CnxInterface,
        pagosAbonosCab: CxpPagosAbonosCabInterface,
        arrObjFormasPago: CxpFormaPagoInterface[],
    ) {
        try {
            const {
                codEmpresa,
                codTipoBeneficiario,
                codBeneficiario,
                descripcion,
                arrObjActMovimiento
            } = pagosAbonosCab;

            let glosa =  'Pago Por::'
            for(const obj of arrObjFormasPago){
                if(obj.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.TransferenciaBancaria){
                
                    const [datosMaestroBanco] = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                        cnx,
                        codEmpresa,
                        obj.codMaestroBancos
                    );
                    
                    if (!datosMaestroBanco)
                        throw new Error(NO_EXISTE_REGISTRO(`maestro banco: ${  obj.codMaestroBancos }`));
                    
                    let numDocumento = 'DE/LOS DOCUMENTO(S) '
                    for(const objMov of arrObjActMovimiento){
                        if(objMov.numMovimiento != '')
                            numDocumento += `${objMov.numMovimiento},`
                    }
                    numDocumento = numDocumento.slice(0, -1)
                    glosa +=` TRANSFERENCIA BANCARIA #${datosMaestroBanco.banco}:${numDocumento}`
                }
                if(obj.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.CruceCuentas)
                    glosa += ' CRUCE DE CUENTAS:'
                if(obj.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.NotaCredito)
                    glosa += ` CANCELACION CON N/C ${obj.codDocumento}`
                if(obj.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.Anticipo)
                    glosa += ` ANTICIPO #${obj.codDocumento}`
                 if(obj.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.TarjetaCredito)
                    glosa += ' CANCELACION CON TARJ.CREDITO:'
            }
            let nombreCompleto
            if(codTipoBeneficiario == COD_TIPO_PERSONA_PROVEEDOR){

                const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                    cnx,
                    codEmpresa,
                    codBeneficiario,
                );
                nombreCompleto = `AL PROVEEDOR ${datosProveedor.nombres} ${datosProveedor.apellidos}`
            }else{

                const queryParams = {
                    codEmpresa,
                    codTipoPersona: COD_TIPO_PERSONA_EMPLEADO,
                    codEntidad: codBeneficiario
                }

                const { data: { data: datosEmpleado }} = await SeguridadHelper.getByCodWithQueryParams(
                    URL_PERSONA_GET_BY_COD_TIPO_PERSONA_AND_COD_ENTIDAD,
                    queryParams
                );

                if (!datosEmpleado)
                    throw new Error(NO_EXISTE_REGISTRO(`rol empleado: ${ codBeneficiario }`));

                nombreCompleto = `AL EMPLEADO ${datosEmpleado.nombreCompleto}`
            }
            glosa += `${nombreCompleto} P/R:${descripcion}`

            return glosa;

        } catch (error) {
            throw error;
        }
    }   

    private buildAsientoContableCabFormaPago(
        pagosAbonosCab: CxpPagosAbonosCabInterface,
        datosAsientoContable: ConAsientoContableCxpPagosAbonosInterface,
        tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface
    ) {
        try {
            const {
                codEmpresa,
                fechaPago,
                abonoTotal,
                codSucursal
            } = pagosAbonosCab;

            const { codTipoMov, glosa } = tipoMovAsientoContable;
            const { codDepartamento }   = datosAsientoContable;

            const codModulo     = global.codModulo;
            const codOpcion     = global.codOpcion;
            const codUsuarioIng = global.usuarioSistema.codUsuario;

            const cabecera: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov,
                codModulo,
                tipoAsientoContable  : ConTipoAsientoContableEnum.Automatico,
                estGrabadoCompleto   : 'A',
                codMoneda            : COD_MONEDA_DOLAR,
                totMonedaLocalDebito : abonoTotal,
                totMonedaLocalCredito: abonoTotal,
                codSucursal,
                codDepartamento,
                fecEmision           : String(fechaPago),
                glosa,
                codOpcion,
                codCabTransaccion    : null,
                beneficiario         : null,
                codUsuarioIng
            };

            return cabecera;
        } catch (error) {
            throw error;
        }
    }   

    private async buildAsientoContableDetFormasPago(
        cnx: CnxInterface,
        pagosAbonosCab: CxpPagosAbonosCabInterface,
        arrObjFormasPago: CxpFormaPagoInterface[]
    ) {
        try {
            const {
                codEmpresa,
                codBeneficiario,
                abonoTotal,
                codTipoBeneficiario,
            } = pagosAbonosCab;
            let codCuentaBeneficiario = 0
            
            if(codTipoBeneficiario == COD_TIPO_PERSONA_PROVEEDOR){

                const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                    cnx,
                    codEmpresa,
                    codBeneficiario,
                );
    
                codCuentaBeneficiario = datosProveedor.codCuenta;
            }else{
                let { valParametro } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_cuenta_memo'
                );
                codCuentaBeneficiario = valParametro
            }

            let arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [];

            arrObjIngDetalle.push({
                codCuenta            : codCuentaBeneficiario,
                valMonedaLocalDebito : abonoTotal,
                valMonedaLocalCredito: 0,
                txtDetalle           : null,
                codCentroCosto       : null,
                estDeducible         : null
            });
            for (const formaPago of arrObjFormasPago) {
                const { codCuenta, abono } = formaPago;
                
                arrObjIngDetalle.push({
                    codCuenta,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: abono,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                });
            }

            return arrObjIngDetalle;

        } catch (error) {
            throw error;
        }
    }

    private async insertArrObjAbonoCuota(
        cnx: CnxInterface,
        objPagoAbono: CxpPagosAbonosCabInterface,
        arrObjFormasPago: CxpFormaPagoInterface[],
        arrObjMov : CxpMovimientoActInterface[]
    ) {
        try {
            const {
                codEmpresa,
                estTipoPago,
                pagoSujRetencion,
                codPaisPago,
                dobleTributacion,
                fechaPago,
                codCabTransaccion
            } = objPagoAbono
            const cxpAbonoCuotaComponent = new CxpAbonoCuotaComponent()
            const cxpMovPagosComponent = new CxpMovPagosComponent()
            let numInvocAntSecuencia = 0
            for(const objMov of arrObjMov){
                const { codMovimiento } = objMov
                const [objAbonoCuota] = await cxpAbonoCuotaComponent.getMaxSecAbonoByCodMovimiento(
                    cnx,
                    codEmpresa,
                    codMovimiento
                )
                let secAbono = 0
                if(objAbonoCuota){
                    secAbono =  Number(objAbonoCuota.secAbono)
                }
                for(const formaPago of arrObjFormasPago){

                    const movPagos : CxpMovPagosProcesoInterface = {
                        codEmpresa,
                        codFormaPago     : formaPago.codFormaPago,
                        codMovimiento,
                        codAnticipo      : 0,
                        valorUsoAnticipo : formaPago.abono
                    } 

                    const secMovPago = await cxpMovPagosComponent.insert(
                        cnx,
                        movPagos,
                        numInvocAntSecuencia
                    )
                    numInvocAntSecuencia++
                    secAbono++
                    const abonoCuota : CxpAbonoCuotaProcesoInterface = {
                        codEmpresa,
                        secAbono,
                        secCuota          : 1,
                        codMovimiento,
                        valorCuota        : formaPago.abono,
                        abono             : formaPago.abono,
                        saldo             : 0,
                        codCabTransaccion,
                        estTipoPago,
                        codPaisPago,
                        codFormaPago      : formaPago.codFormaPago,
                        dobleTributacion,
                        pagoSujRetencion,
                        secMovPago,
                        fecPago           : String(fechaPago)
                    }

                    await cxpAbonoCuotaComponent.insert(
                        cnx,
                        abonoCuota
                    )
                }
            }

            return true;
                   
        } catch (error) {
            throw error;
        }
    }

    private async insertFormasPagoPagosAbonos(
        cnx: CnxInterface,
        payload: CxpPagosAbonosProcesoInterface,
    ) {
        try {
            
            const { 
                cabPagosAbonos,
                arrObjFormasPago
            } = payload;

            const { 
                codEmpresa,
                codSucursal,
                codBeneficiario,
                codTipoBeneficiario,
                descripcion,
                fechaPago,
                arrObjActMovimiento,
                codCabTransaccion
            } = cabPagosAbonos;   
            let numDocumentos = ''

            for(const objMov of arrObjActMovimiento){
                if(objMov.numMovimiento != '')
                    numDocumentos += `${objMov.numMovimiento},`
            }         

            const datosAdicPagoAbonoFormaPago: CxpPagosAbonosDatosAdicFormaPagoInterface = {
                codEmpresa,
                codSucursal,
                codBeneficiario,
                fecEmision: fechaPago,
                codTipoBeneficiario,
                descripcion,
                numDocumentos,
                codCabTransaccion
            };

            const arrObjMovBancario = arrObjFormasPago.filter((elem) => {
                return (
                    elem.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.TransferenciaBancaria
                    );
            });
                
            if (arrObjMovBancario.length > 0) {
                await this.insertFormasPagoMovsBancarios(
                    cnx,
                    datosAdicPagoAbonoFormaPago,
                    arrObjMovBancario
                );
            }
                    
            const arrObjAnticipo = arrObjFormasPago.filter((elem) => {
                return (
                    elem.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.Anticipo
                );
            });

            if (arrObjAnticipo.length > 0) {
                await this.updateFormasPagoDocPagarAnticipo(
                    cnx,
                    codEmpresa,
                    arrObjAnticipo
                )
            };

            const arrObjDocPagarNotaCredito = arrObjFormasPago.filter((elem) => elem.tipoFormaPago === CxpPagosAbonosTipoFormaPagoEnum.NotaCredito);

            if (arrObjDocPagarNotaCredito.length > 0) {
                await this.updateFormasPagoDocsPagarNotaCredito(
                    cnx,
                    codEmpresa,
                    arrObjDocPagarNotaCredito
                )
            };
        } catch (error) {
            throw error;
        }
    }

    private async insertFormasPagoMovsBancarios(
        cnx: CnxInterface,
        datosAdicPagosAbonos: CxpPagosAbonosDatosAdicFormaPagoInterface,
        arrObjFormasPago: CxpFormaPagoInterface[]
    ) {
        try {
            const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
            const banMovBancarioDetComponent = new BanMovBancarioDetComponent();

            const { 
                codEmpresa,
                codBeneficiario,
                codTipoBeneficiario,
                fecEmision,
                codSucursal ,
                descripcion,
                numDocumentos,
                codCabTransaccion
            } = datosAdicPagosAbonos;

            let numInvocAntSecuencia = 0;
            
            for (const formaPago of arrObjFormasPago) {
                const {
                    codMaestroBancos,
                    codBanco,
                    abono,
                    numDocumento
                } = formaPago;

                const [datosMaestroBanco] = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                    cnx,
                    codEmpresa,
                    codMaestroBancos
                );

                if (!datosMaestroBanco)
                    throw new Error(NO_EXISTE_REGISTRO(`maestro banco: ${ codMaestroBancos }`));
                
                let razonSocial = ''
                let nombreCompleto = ''
                let codCuentaBeneficiario = 0
                if(codTipoBeneficiario == COD_TIPO_PERSONA_PROVEEDOR){

                    const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                        cnx,
                        codEmpresa,
                        codBeneficiario,
                    );

                    razonSocial = datosProveedor.razonSocial
                    nombreCompleto = `${datosProveedor.nombres} ${datosProveedor.apellidos}`
                    codCuentaBeneficiario = datosProveedor.codCuenta
                }else{

                    const queryParams = {
                        codEmpresa,
                        codTipoPersona: COD_TIPO_PERSONA_EMPLEADO,
                        codEntidad: codBeneficiario
                    }
                    const { data: { data: datosEmpleado }} = await SeguridadHelper.getByCodWithQueryParams(
                        URL_PERSONA_GET_BY_COD_TIPO_PERSONA_AND_COD_ENTIDAD,
                        queryParams
                    );

                    if (!datosEmpleado)
                        throw new Error(NO_EXISTE_REGISTRO(`rol empleado: ${ codBeneficiario }`));

                    razonSocial = datosEmpleado.razonSocial
                    nombreCompleto = `${datosEmpleado.nombreCompleto}`

                    let { valParametro } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        'cod_cuenta_memo'
                    );
                    codCuentaBeneficiario = valParametro
                }
                
                const nomBeneficiario       : string = razonSocial || `${ nombreCompleto}`;
                let tipoBeneficario = 'Empleado'
                if(codTipoBeneficiario == COD_TIPO_PERSONA_PROVEEDOR){
                    tipoBeneficario = 'Proveedor'
                }
                
                const payload: BanMovBancariaProcesoInterface = {
                    codEmpresa,
                    codMaestroBancos,
                    codTipoMov           : COD_TIPO_MOV_NOT_CREDITO_BCO,
                    fecMovimiento        : String(fecEmision),
                    nroCuentaBancaria    : String(datosMaestroBanco.cuentaBancaria),
                    codBanco,
                    codBeneficiario      ,
                    codMoneda            : COD_MONEDA_DOLAR,
                    tipoBeneficiario     : codTipoBeneficiario,
                    valorMovimiento      : abono,
                    descripcionMovimiento: DESCRIPCION_MOV_BANCARIO_PAGOS_ABONOS(
                        tipoBeneficario, 
                        nomBeneficiario,
                        descripcion,
                        numDocumentos
                    ),
                    codCabTransaccion,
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
                    numNota              : numDocumento,
                    codModulo            : global.codModulo,
                    codCuenta: null,
                    codPersona           : null,
                    numPapeletaDeposito  : null,
                    codCabTransaccionAnu : null,
                    nomBeneficiario      : null,
                    fechaEntregaCheque   : null,
                    codAnticipo          : null,
                    nomOtros             : null,
                    codOpcion            : null,
                    nroActual            : null,
                    codAsientoEfectividad: null
                };

                const codMovBancos = await banMovBancarioCabComponent.insert(
                    cnx,
                    payload,
                    numInvocAntSecuencia
                );

                const payloadDet: BanMovBancariaProcesoDetInterface = {
                    codEmpresa,
                    codMovBancos,
                    secDetalleBancos: 1,
                    codCuenta       : codCuentaBeneficiario,
                    monto           : null,
                    montoh          : abono,
                    codCentroCosto  : null
                };

                await banMovBancarioDetComponent.insert(cnx, payloadDet);
                numInvocAntSecuencia++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateFormasPagoDocsPagarNotaCredito(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjFormasPago: CxpFormaPagoInterface[]
    ) {
        try {
            const cxpMovimientoComponent       = new CxpMovimientoComponent();
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();

            for (const formaPago of arrObjFormasPago) {
                const { codDocumento, abono: actualAbono, codBanco: secCuota } = formaPago;

                const [ datosCuotaMov ] = await cxpCuotaMovimientoComponent.getByCodMovimientoAndSecCuota(
                    cnx,
                    codEmpresa,
                    Number(codDocumento),
                    secCuota
                );

                const [ datosMov ] = await cxpMovimientoComponent.getByCodMovimiento(
                    cnx,
                    codEmpresa,
                    Number(codDocumento),
                );

                const { saldo, abono , estPagoCuota, estCuota} = datosCuotaMov;
                const { total } = datosMov;

                if( estCuota == 'A' && estPagoCuota == 'P' || estPagoCuota == null){
                    
                    const nuevoSaldo = saldo - actualAbono;
                    const nuevoAbono = abono + actualAbono;

                    const actualTotal = total - abono

                    let payload: CxpMovimientoNotaCreditoInterface               = null;
                    let payloadCuotaMov: CxpCuotaMovimientoValoresCuotaInterface = null;

                    if (nuevoSaldo === 0) {
                        payloadCuotaMov = {
                            abono       : nuevoAbono,
                            saldo       : nuevoSaldo,
                            estPagoCuota: 'T'
                        };
                    } else {
                        payloadCuotaMov = {
                            abono: nuevoAbono,
                            saldo: nuevoSaldo,
                        };
                    }
                
                    const clavesCuotaMov: CxpCuotaMovimientoClavesInterface = {
                        codEmpresa,
                        codMovimiento: Number(codDocumento),
                        secCuota,
                    };

                    await cxpCuotaMovimientoComponent.updateValoresCuota(
                        cnx,
                        clavesCuotaMov,
                        payloadCuotaMov
                    );

                    if(actualTotal === 0){
                        payload = {
                            estPagoDocumento: 'T'
                        }
                    }else{
                        payload = {
                            estPagoDocumento: 'P'
                        }
                    }
                    
                    await cxpMovimientoComponent.updateNotaCredito(
                        cnx,
                        codEmpresa,
                        Number(codDocumento),
                        payload
                    );

                }
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateFormasPagoDocPagarAnticipo(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjFormasPago: CxpFormaPagoInterface[]
    ) {
        try {
            const cxpAnticipoComponent       = new CxpAnticipoComponent();

            for (const formaPago of arrObjFormasPago) {
                const { abono: actualAbono, codDocumento: codAnticio } = formaPago

                const [ datosAnticipo ] = await cxpAnticipoComponent.getByCodAnticipo(
                    cnx,
                    codEmpresa,
                    Number(codAnticio)
                );
                
                const { valorAnticipo, valorUsado } = datosAnticipo;
                const nuevoValorUsado  = valorUsado + actualAbono

                let payload : CxpAnticipoUpdateInterface = null
                if (valorAnticipo === nuevoValorUsado) {
                    payload = {
                        valorUsado    : nuevoValorUsado,
                        estUsoAnticipo: 'T'
                    };
                } else {
                    payload = {
                        valorUsado    : nuevoValorUsado,
                        estUsoAnticipo: 'P'
                    };
                }
                await cxpAnticipoComponent.update(
                    cnx,
                    codEmpresa,
                    Number(codAnticio),
                    payload
                )
            }
            return true;
        } catch (error) {
            throw error;
        }
    }
    
    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

}
