import { Request } from 'express';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { BanMovBancariaProcesoDetInterface } from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import { EntityManager } from 'typeorm';
import { ConAsientoContableCabProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { 
    COD_MONEDA_DOLAR, 
    COD_TIPO_PERSONA_CLIENTE, 
    COD_TIPO_PERSONA_OTROS, 
    COD_TIPO_PERSONA_PROVEEDOR, 
    GLOSA_ASIENTO_CONTABLE_MOVIMIENTO_BODEGA, 
} from '../../../globals/configuracion/environment';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import BanMovBancarioDetComponent from '../movimientos-bancarios-det/component';
import BanMovBancarioCabComponent from './component';
import XLSX from 'xlsx';
import { 
    BanMovBancariaProcesoInterface, 
    BanMovBancariasAnularInterface, 
    BanMovBancariasClavesCabInterface, 
    BanMovBancariasGetAllAvanzadaInterface, 
    BanMovBancariasIngresarInterface, 
    BanMovBancarioCabAsientoDepositoDetInterface, 
    BanMovBancarioCabAsientoDepositoInterface, 
    BanMovBancarioCabFormaPagoInterface, 
    BanMovBancarioCabIdentificarInterface, 
    BanMovBancariosEstadoCuentaInterface
} from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { SecuenciaLargaControllerLib, SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM } from '../../../globals/seguridad/urlEndpoints';
import { SecuenciaLargaGetInterface } from '@viamatica/mv3-lib-seg-parametros/build/src/interfaces/seguridad/secuenciaLarga.interface';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import { URL_CLIENTE } from '../../../globals/ventas/urlEndpoints';
import VentasHelper from '../../../helpers/ventasHelper';
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
import { CxcAnticipoFormaPagoInterface, CxcAnticipoProcesoInterface } from '../../../interfaces/ventas/cxcAnticipo.interface';
import { CxpFormaPagoVentasEnum } from '../../../enum/cxpFormaPagoEnum';
import CxcAnticipoController from '../../cuentas-por-cobrar/anticipo/controller';
import { DEPOSITO_IDENTIFICADO } from '../../../globals/bancos/mensajes';

export default class BanMovBancarioCabController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Busqueda avanzada de movimientos bancarios
     * @param req 
     * @returns array
    */
    getAllAvanzada(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanMovBancariasGetAllAvanzadaInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanMovBancarioCabComponent().getAllAvanzada(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista movimientos bancarios por asignar por filtros 
     * @param req 
     * @returns array
    */
    getAllDepositosPorAsignar(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanMovBancariasGetAllAvanzadaInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanMovBancarioCabComponent().getAllDepositosPorAsignar(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista estado de cuenta por filtros
     * @param req 
     * @returns array
     */
    getAllEstadoCuenta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanMovBancariosEstadoCuentaInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanMovBancarioCabComponent().getAllEstadoCuenta(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar mov. bancarios por codMovBancos
     * @param req 
     * @returns CajBankRubroBancoModel
    */
    async getByCodMovBancario(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovBancos      = req.params.codMovBancos;

            const [ datosMovBancarios ] = await new BanMovBancarioCabComponent().getByCodMovBancario(
                cnx,
                codEmpresa,
                codMovBancos
            );

            if(!datosMovBancarios)
                throw new Error(NO_EXISTE_REGISTRO('mov. bancarios'));
            
            return datosMovBancarios;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa mov. bancarios cab y det, asiento contable.
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const {
            cabeceraMov,
            arrObjIngDetMovBan
        } = req.body as BanMovBancariasIngresarInterface;

        const { codEmpresa } = cabeceraMov;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                if(arrObjIngDetMovBan.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrObjIngDetMovBan'));

                const datosAsientoContable = await this.buildAsientoContable(
                    cnxTran,
                    cabeceraMov,
                    arrObjIngDetMovBan
                );

                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnxTran,
                    datosAsientoContable.cabecera,
                    datosAsientoContable.arrObjIngDetalle
                );
                
                cabeceraMov.codCabTransaccion = codCabTransaccion;

                const codMovBancos = await new BanMovBancarioCabComponent().insert(cnxTran, cabeceraMov);

                const objMovCabClaves: BanMovBancariasClavesCabInterface = {
                    codEmpresa,
                    codMovBancos
                };

                await this.insertArrObjDetMovBan(
                    cnxTran,
                    objMovCabClaves,
                    arrObjIngDetMovBan
                );

                return {
                    codMovBancos,
                    codCabTransaccion
                };

            } catch (error) {
                throw error;
            }
        }); 
    }

    private async insertArrObjDetMovBan(
        cnx: CnxInterface,
        objMovCabClaves: BanMovBancariasClavesCabInterface,
        arrObjIngDetMovBan: BanMovBancariaProcesoDetInterface[]
    ) {
        try {
            const banMovBancarioDetComponent = new BanMovBancarioDetComponent();

            const { codEmpresa, codMovBancos } = objMovCabClaves;

            const [ datoSecuencia ] = await banMovBancarioDetComponent.getMaxCodByCodMovBancos(
                cnx,
                codEmpresa,
                codMovBancos
            );

            let secDetalleBancos = 1;

            if(datoSecuencia.secDetalleBancos)
                secDetalleBancos = datoSecuencia.secDetalleBancos + 1;

            for(const detalleMovimiento of arrObjIngDetMovBan) {
                detalleMovimiento.codEmpresa        = codEmpresa;
                detalleMovimiento.codMovBancos      = codMovBancos;
                detalleMovimiento.secDetalleBancos  = secDetalleBancos;

                await banMovBancarioDetComponent.insert(cnx, detalleMovimiento);                
                secDetalleBancos++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    anular(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codMovBancos = req.params.codMovBancos;
                const codUsuario = global.usuarioSistema.codUsuario;

                const banMovBancarioCabComponent = new BanMovBancarioCabComponent();

                await banMovBancarioCabComponent.delete(
                    cnxTran,
                    codEmpresa,
                    codMovBancos
                );

                const [datosMov] = await banMovBancarioCabComponent.getByCodMovBancario(
                    cnxTran,
                    codEmpresa,
                    codMovBancos
                );

                const {
                    codCabTransaccion
                } = datosMov;

                if(codCabTransaccion) {
                    const payload: BanMovBancariasAnularInterface = {
                        codEmpresa,
                        codCabTransaccion: codCabTransaccion,
                        codUsuarioAnu: codUsuario
                    };

                    await AsientoContableHelper.anular(cnxTran, payload);
                }

                return { codMovBancos };
               
            } catch (error) {
                throw error;
            }
        })

    }

    private async buildAsientoContable(
        cnx: CnxInterface,
        cabeceraMov: BanMovBancariaProcesoInterface,
        arrObjIngDetMovBan: BanMovBancariaProcesoDetInterface[]
    ) {
        try {
            const {
                codEmpresa,
                codSucursal,
                valorMovimiento,
                codTipoMov,
                codDepartamento,
                fecMovimiento,
            } = cabeceraMov;

            const codModulo     = global.codModulo;
            const codOpcion     = global.codOpcion;
            const codUsuarioIng = global.usuarioSistema.codUsuario;

            const cabecera: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov,
                codModulo,
                tipoAsientoContable         : "A",
                estGrabadoCompleto          : "A",
                codMoneda                   : COD_MONEDA_DOLAR,
                totMonedaLocalDebito        : valorMovimiento,
                totMonedaLocalCredito       : valorMovimiento,
                codSucursal,
                codDepartamento,
                codUsuarioIng,
                glosa                       : GLOSA_ASIENTO_CONTABLE_MOVIMIENTO_BODEGA,
                codOpcion,
                fecEmision                  : fecMovimiento,
                codCabTransaccion           : null,
                beneficiario                : null
            };

            const arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [];

            for(const movBanDet of arrObjIngDetMovBan ) {
               
                const {
                    codCentroCosto,
                    estDeducible,
                    codCuenta,
                    monto,
                    montoh
                } = movBanDet;
                 
                arrObjIngDetalle.push(
                    {
                        codCuenta               : codCuenta,         
                        valMonedaLocalDebito    : monto,
                        valMonedaLocalCredito   : montoh,
                        txtDetalle              : "",
                        codCentroCosto,
                        estDeducible
                    }
                );
            }

            return {
                cabecera,
                arrObjIngDetalle
            };

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Carga datos (mov. bancarios) de archivo excel
     * @param req 
     * @returns object
    */
    cargarExcel(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                
                const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
                const banMovBancarioDetComponent = new BanMovBancarioDetComponent();
                    
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true});
                const arrNomHojas = archivo.SheetNames;                

                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[3]], { raw: false, dateNF: 'yyyy-mm-dd' });     
                
                const codEmpresa = Number(req.body.codEmpresa);
                const codSucursal = Number(req.body.codSucursal);
                
                const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                    codEmpresa,
                    codSucursal,
                    codParamSec                 : 'cod_mov_bancos',
                    SegSucursalParametroModelMS : SegSucursalParametroModel
                };
    
                const { secuenciaLarga: codMovBancos } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(cnx, objCondSecuenciaLarga);
                
                let { valParametro: secDetalleBancos } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'sec_detalle_bancos'
                );

                for (const dato of arrDatos) { 
                    const payload: BanMovBancariaProcesoInterface = {
                        codEmpresa,
                        codMovBancos,
                        secDetalleBancos,
                        codSucursal             : Number(dato.codSucursal),
                        codTipoMov              : Number(dato.codTipoMov),
                        fecMovimiento           : dato.fecMovimiento,
                        estMovimiento           : dato.estMovimiento,
                        codMaestroBancos        : Number(dato.codMaestroBancos),
                        codRubroBanco           : Number(dato.codRubroBanco),
                        estConciliacion         : dato.estConciliacion,
                        codPersona              : Number(dato.codPersona),
                        numPapeletaDeposito     : dato.numPapeletaDeposito,
                        valorMovimiento         : Number(dato.valorMovimiento),
                        descripcionMovimiento   : dato.descripcionMovimiento,
                        codCuenta               : Number(dato.codCuenta),
                        monto                   : Number(dato.monto),
                        montoh                  : Number(dato.montoh),
                        codCabTransaccion       : null,
                        numComprobanteEgreso    : null,
                        codCabTransaccionAnu    : null,
                        nomBeneficiario         : null,
                        fechaEntregaCheque      : null,
                        codAnticipo             : null,
                        nroCuentaBancaria       : null,
                        codBanco                : null,
                        codBeneficiario         : null,
                        codMoneda               : null,
                        tipoBeneficiario        : null,
                        estVerificado           : null,
                        estChequeDia            : null,
                        tipoCheque              : null,
                        estEfectividad          : null,
                        estCheque               : null,
                        nomOtros                : null,
                        numNota                 : null,
                        codModulo               : null,
                        codOpcion               : null,
                        nroActual               : null,
                        codAsientoEfectividad   : null
                    };

                    await banMovBancarioCabComponent.insertCargaExcel(cnxTran, payload);
                    
                    const payloadDet: BanMovBancariaProcesoDetInterface = {
                        codEmpresa,
                        codMovBancos,
                        secDetalleBancos,
                        codCuenta       : Number(dato.codCuenta),
                        monto           : Number(dato.monto),
                        montoh          : Number(dato.montoh),
                        codCentroCosto  : null
                    };
                    
                    await banMovBancarioDetComponent.insert(cnxTran, payloadDet);
                    secDetalleBancos++;
                }   

                const payloadParam = {
                    codMovBancos
                };

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_mov_bancos',
                    payloadParam
                );

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'sec_detalle_bancos',
                    payloadParam
                );

                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        });
    }

     /**
     * @description Modificar movimiento bancarios cab,
     * ingresa asiento contable
     * ingresa cxc doc cobrar
     * ingresa cancelacion en cxc cab cancelacion y cxc det cancelacion
     * ingresa formas de pago
     * @param req 
     * @returns object
    */
    identificarDeposito(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codMovBancos = req.params.codMovBancos;

                const payload = req.body as BanMovBancarioCabIdentificarInterface;

                const {
                    codBeneficiario,
                    codSucursal,
                    codDepartamento,
                    concepto,
                    fecAsignacion,
                    generarAnticipo,
                    tipoBeneficiario,
                    valorMovimiento,
                    nombreBeneficiario
                } = payload;

                const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
                let  datosAnticipo = {
                    codDocCobrar: '',
                    codCabCancelacion: ''
                };
                const [datosBanMov] = await banMovBancarioCabComponent.getByCodMovBancario(
                    cnxTran,
                    codEmpresa,
                    codMovBancos,
                );

                const {
                    asientoAsignacion,
                    codTipoMov,
                    codCabTransaccion,
                    codBanco,
                    codMaestroBancos,
                    nroDocumento,
                    codCuenta
                } = datosBanMov;

                if(asientoAsignacion)
                    throw new Error(DEPOSITO_IDENTIFICADO);
                
                const { txtParametro:generaAsiento } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'genera_asiento_dep_x_asignar_nuevo'
                );
                let asiento = null;
                if(generaAsiento == 'S'){
                    const codCuenta =  await this.getCuentaAnticipo(
                        cnxTran,
                        codEmpresa,
                        payload
                    );

                    const { txtParametro:cuentaDep } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        'cuenta_dep_x_identificar'
                    );
                    const cabMov: BanMovBancarioCabAsientoDepositoInterface  = {
                        codEmpresa,
                        codSucursal,
                        valorMovimiento,
                        codTipoMov,
                        codDepartamento,
                        fecAsignacion,
                        glosa: concepto,
                        codCuenta,
                        beneficiario: nombreBeneficiario
                    };

                    const detMov:BanMovBancarioCabAsientoDepositoDetInterface [] =[
                        {
                            codCuenta: Number(cuentaDep),
                            codCentroCosto: null,
                            estDeducible: null,
                            monto: valorMovimiento,
                            montoh: 0
                        },
                        {
                            codCuenta,
                            codCentroCosto: null,
                            estDeducible: null,
                            monto: 0,
                            montoh: valorMovimiento
                        }
                    ];
                        
                    const datosAsientoContable = await this.buildAsientoContableDeposito(
                        cnxTran,
                        cabMov,
                        detMov
                    );
    
                    const { codCabTransaccion } = await AsientoContableHelper.insert(
                        cnxTran,
                        datosAsientoContable.cabecera,
                        datosAsientoContable.arrObjIngDetalle,
                        0
                    );
                    asiento = codCabTransaccion;
                }
                const cajBankMovimientosBancosModel = new CajBankMovimientosBancosModel;
                cajBankMovimientosBancosModel.codBeneficiario = codBeneficiario;
                cajBankMovimientosBancosModel.tipoBeneficiario = tipoBeneficiario;
                cajBankMovimientosBancosModel.nomBeneficiario = nombreBeneficiario;
                cajBankMovimientosBancosModel.descripcionMovimiento = concepto;
                cajBankMovimientosBancosModel.fechaAsignacion = fecAsignacion;
                cajBankMovimientosBancosModel.asientoAsignacion = asiento;

                await banMovBancarioCabComponent.update(
                    cnxTran,
                    codEmpresa,
                    codMovBancos,
                    cajBankMovimientosBancosModel
                );

                if(generarAnticipo == 1){

                    const objFormaPago:BanMovBancarioCabFormaPagoInterface ={
                        codBanco,
                        codCuenta,
                        codMaestroBancos,
                        numPapeletaDeposito: nroDocumento
                    }

                    const resp = await this.insertAnticipo(
                        cnxTran,
                        codEmpresa,
                        payload,
                        objFormaPago
                    );
                    datosAnticipo.codCabCancelacion = resp.codCabCancelacion;
                    datosAnticipo.codDocCobrar = resp.codDocCobrar;

                }
                
                return { 
                    codMovBancos,
                    codDocCobrar: datosAnticipo.codDocCobrar,
                    codCabCancelacion: datosAnticipo.codCabCancelacion
                };
               
            } catch (error) {
                throw error;
            }
        })

    }

    private async getCuentaAnticipo(
        cnx: CnxInterface,
        codEmpresa: number,
        objMovBancos:BanMovBancarioCabIdentificarInterface
    ) {
        try {
            const {
                codBeneficiario,
                tipoBeneficiario,
                generarAnticipo,
                codCuentaOtros
            } = objMovBancos;
            let codCuentaAnticipo = null;
            switch (tipoBeneficiario){
                case COD_TIPO_PERSONA_CLIENTE:

                    if(generarAnticipo == 1){
                        const { data: { data: datosCliente }} = await VentasHelper.getByCod(
                            URL_CLIENTE,
                            codEmpresa,
                            codBeneficiario
                        );
                        codCuentaAnticipo = datosCliente.codCuentaAnticipo;
                        
                        const { txtParametro:cuentaAnt } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                            cnx,
                            codEmpresa,
                            'cuenta_ant_dep_x_identificar'
                        );
                        if(cuentaAnt)
                            codCuentaAnticipo = cuentaAnt;
                    }else{
                        const { txtParametro:cuentaCliente } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                            cnx,
                            codEmpresa,
                            'cuenta_cliente_dep_x_identificar'
                        );
                        codCuentaAnticipo = cuentaCliente;
                    }
                    break;
                case COD_TIPO_PERSONA_PROVEEDOR:
                    const { txtParametro:cuentaProveedor } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        'cuenta_proveedor_dep_x_identificar'
                    );
                    codCuentaAnticipo = cuentaProveedor;
                    break;
                case COD_TIPO_PERSONA_OTROS:
                    const { txtParametro:cuentaOtros } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        'cuenta_otros_dep_x_identificar'
                    );
                    if(cuentaOtros && cuentaOtros != '0')
                        codCuentaAnticipo = cuentaOtros;
                    else
                        codCuentaAnticipo = codCuentaOtros;
                    break;
            }

            return codCuentaAnticipo;

        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableDeposito(
        cnx: CnxInterface,
        cabeceraMov: BanMovBancarioCabAsientoDepositoInterface,
        arrObjIngDetMovBan: BanMovBancarioCabAsientoDepositoDetInterface[]
    ) {
        try {
            const {
                codEmpresa,
                codSucursal,
                valorMovimiento,
                codTipoMov,
                codDepartamento,
                fecAsignacion,
                glosa,
                beneficiario
            } = cabeceraMov;

            const codModulo     = global.codModulo;
            const codOpcion     = global.codOpcion;
            const codUsuarioIng = global.usuarioSistema.codUsuario;

            const cabecera: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov,
                codModulo,
                tipoAsientoContable         : "A",
                estGrabadoCompleto          : "A",
                codMoneda                   : COD_MONEDA_DOLAR,
                totMonedaLocalDebito        : valorMovimiento,
                totMonedaLocalCredito       : valorMovimiento,
                codSucursal,
                codDepartamento,
                codUsuarioIng,
                glosa,
                codOpcion,
                fecEmision                  : fecAsignacion,
                codCabTransaccion           : null,
                beneficiario,
                estMayorizacion: 'NO'
            };

            const arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [];

            for(const movBanDet of arrObjIngDetMovBan ) {
               
                const {
                    codCuenta,
                    codCentroCosto,
                    estDeducible,
                    monto,
                    montoh
                } = movBanDet;
                 
                arrObjIngDetalle.push(
                    {
                        codCuenta,
                        valMonedaLocalDebito    : monto,
                        valMonedaLocalCredito   : montoh,
                        txtDetalle              : "",
                        codCentroCosto,
                        estDeducible
                    }
                );
            }

            return {
                cabecera,
                arrObjIngDetalle
            };

        } catch (error) {
            throw error;
        }
    }

    private async insertAnticipo(
        cnx: CnxInterface,
        codEmpresa: number,
        objBanMov:BanMovBancarioCabIdentificarInterface,
        objFormaPago:BanMovBancarioCabFormaPagoInterface
    ) {
        try {
            const {
                codBeneficiario,
                codCobrador,
                codDepartamento,
                codSucursal,
                fecAsignacion,
                nombreBeneficiario,
                concepto,
                valorMovimiento,
                codCaja
            } = objBanMov;

            const {
                codBanco,
                codCuenta,
                codMaestroBancos,
                numPapeletaDeposito
            }  = objFormaPago;

            const { valParametro:tipoPago } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'tipo_pago_deposito'
            );
            let tipoFormaPago = '';
            
            switch(tipoPago){
                case CxpFormaPagoVentasEnum.TransferenciaBancaria:
                    tipoFormaPago = "BAN";
                    break;
                case CxpFormaPagoVentasEnum.Cheque:
                    tipoFormaPago = "CH";
                    break;
                case CxpFormaPagoVentasEnum.Deposito:
                    tipoFormaPago = "DEP";
                    break;
                case CxpFormaPagoVentasEnum.Efectivo:
                    tipoFormaPago = "EF";
                    break;
                case CxpFormaPagoVentasEnum.NotaCredito:
                    tipoFormaPago = "NCC";
                    break;
                case CxpFormaPagoVentasEnum.Retencion:
                    tipoFormaPago = "RET";
                    break;
                case CxpFormaPagoVentasEnum.TarjetaCredito:
                    tipoFormaPago = "TC";
                    break;
                case CxpFormaPagoVentasEnum.TarjetaDebito:
                    tipoFormaPago = "TD";
                    break;
            }

            const arrFormasPago: CxcAnticipoFormaPagoInterface []= [
                {
                    secDetalle: 1,
                    tipoFormaPago,
                    codFormaPago: tipoPago,
                    codCuenta,
                    codBanco,
                    codMaestroBancos,
                    codDocumento: '',
                    numDocumento: numPapeletaDeposito,
                    abono: valorMovimiento,
                    baseImpuesto: 0,
                    tipoPagoTarjeta: ''
                }
            ]
            const body:CxcAnticipoProcesoInterface = {
                codEmpresa,
                codSucursal,
                codDepartamento,
                codCliente: codBeneficiario,
                nomCliente: nombreBeneficiario,
                codCobrador,
                codCaja,
                total: valorMovimiento,
                fecha: fecAsignacion,
                descripcion: '',
                arrFormasPago
            };
            const datosAnticipo = await new CxcAnticipoController().insertAnticipo(
                cnx,
                body,
                1
            );

            return{
                codDocCobrar: datosAnticipo.codDocCobrar,
                codCabCancelacion: datosAnticipo.codCabCancelacion
            }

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