import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import CxpAnticipoComponent from './component';
import { 
    CxpAnticipoGetAllInterface, 
    CxpAnticipoIngresarInterface, 
    CxpAnticipoFormaPagoInterface, 
    CxpAnticipoCabIngresarInterface, 
    CxpAnticipoFormaPagoEfectivoInterface, 
    CxpAnticipoAutocompleteInterface,
    CxpAnticipoDatosAdicInterface
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnticipo.interface";
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { EntityManager } from 'typeorm';
import BanMovBancarioCabComponent from "../../bancos/movimientos-bancarios-cab/component";
import BanMovBancarioDetComponent from "../../bancos/movimientos-bancarios-det/component";
import { 
    BanMovBancariaProcesoInterface, 
    BanMovBancarioCabDatosAdicInterface 
} from "../../../interfaces/financiero/bancos/banMovBancariosCab.interface";
import CxpProveedorComponent from "../proveedor/component";
import BanCuentasBancariasComponent from "../../bancos/cuentas-bancarias/component";
import { BanMovBancariaProcesoDetInterface } from "../../../interfaces/financiero/bancos/banMovBancariosDet.interface";
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import AsientoContableHelper from "../../../helpers/asientoContableHelper";
import { 
    ConAsientoContableCabTipoMovInterface, 
    ConAsientoContableCxpAnticipoInterface, 
    ConAsientoContableCabProcesoInterface, 
    ConAsientoContableAnularInterface
} from "../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface";
import { ConTipoAsientoContableEnum } from "../../../enum/conAsientoContableEnum";
import CajBankMovimientoCajaCabComponent from "../../caja/movimientos-caja-cab/component";
import CajBankMovimientoCajDetComponent from "../../caja/movimientos-caja-det/component";
import { 
    CajBankMovimientoCajaCabProcesoInterface, 
    CajBankMovimientoCajaCabDatosAdicInterface, 
    CajBankMovimientoCajaActualizaInterface
} from "../../../interfaces/financiero/caja/cajBankMovimientoCajaCab.interface";
import { CajBankMoviminetoCajaDetProcesoInterface } from "../../../interfaces/financiero/caja/cajBankMovimientoCajaDet.interface";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { 
    DESCRIPCION_MOV_BANCARIO_ANTICIPO, 
    GLOSA_ASIENTO_CONTABLE 
} from "../../../globals/bancos/mensajes";

import { 
    COD_MONEDA_DOLAR, 
    COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ,
    COD_TIPO_MOV_BANCARIO_ANTICIPO,
    COD_TIPO_MOV_VENTAS,
    COD_TIPO_PERSONA_PROVEEDOR, 
    CXP_COD_FORMA_PAGO_CHEQUE, 
    CXP_COD_FORMA_PAGO_EFECTIVO, 
    CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS,
    COD_TIPO_MOV_CHEQUE,
} from "../../../globals/configuracion/environment";
import { CxpAnticipoModel } from "../../../entities/cxpAnticipoModel";
import { CajBankMovimientosBancosModel } from "../../../entities/cajBankMovimientosBancosModel";
import CajaBankCajaComponent from "../../caja/caja/component";
import { 
    NO_ANULAR_ANTICIPO_CONCILIADO, NO_ANULAR_ANTICIPO_USADO, 
    USUARIO_NO_POSEE_PERMISOS_DE_CAJA, 
    VALIDAR_NRO_VALE_EXISTA, 
    VALOR_ANTICIPO_NO_EXCEDA_EL_MAXIMO_PERMITIDO, 
    VALOR_ANTICIPO_NO_PUEDE_SER_MENOR_PERMITIDO, 
    VERIFICAR_NRO_VALE_UTILIZADO 
} from "../../../globals/cuentas-por-pagar/mensajes";
import { getFechaActualHelper, getHoraActualHelper } from "../../../helpers/fechasHelper";

export default class CxpAnticipoController implements ControllerInterface {

    /**
     * @description Listar anticipos por filtros 
     * @param req 
     * @returns array
    */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as CxpAnticipoGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new CxpAnticipoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar reporte de anticipos por filtros 
     * @param req 
     * @returns array
    */
     getAllReporte(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as CxpAnticipoGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new CxpAnticipoComponent().getAllReporte(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar anticipos por codAnticipo
     * @param req 
     * @returns object
    */
     async getByCodAnticipo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codAnticipo          = Number(req.params.codAnticipo);

            const [ datosBanco ] = await new CxpAnticipoComponent().getByCodAnticipo(
                cnx,
                codEmpresa,
                codAnticipo
            );

            if(!datosBanco)
                throw new Error(NO_EXISTE_REGISTRO('anticipo'));
            
            return datosBanco;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete anticipo por filtros
     * @param req 
     * @returns Array
    */
    async getAutocompleteAnticipo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const condiciones       = req.query as unknown as CxpAnticipoAutocompleteInterface
            return  new  CxpAnticipoComponent().getAutocompleteAnticipo(
                cnx, 
                condiciones
            );
        
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa cxp Anticipo
     *  ingresa ban mov bancario (forma pago transf bancaria o cheque)
     *  ingresa ban mov caja (forma de pago efectivo)
     *  ingresa asiento contable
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

                const payload = req.body as CxpAnticipoIngresarInterface;

                const { 
                    codSucursal,
                    codEmpresa,
                    codFormaPago,
                    codProveedor,
                    fecAnticipo,
                    valorAnticipo,
                    estAnticipo,
                    descripcionAnt,
                    codMovCaja,
                    codBanco,
                    codCuenta,
                    codMaestroBancos,
                    costoTransferencia,
                    codDepartamento,
                    codRubro,
                    codCaja,
                    nroVale
                } = payload;

                let codCajaUsuario;
                const [dtsCaja] = await new CajaBankCajaComponent().getByCodUsuario(
                    cnxTran,
                    codEmpresa,
                    global.usuarioSistema.codUsuario
                );

                codCajaUsuario = dtsCaja.codCaja || null;

                if(codCajaUsuario == null && codFormaPago == CXP_COD_FORMA_PAGO_EFECTIVO)

                    throw new Error(USUARIO_NO_POSEE_PERMISOS_DE_CAJA);
                
                const objAnticipo = {
                    codSucursal,
                    codEmpresa,
                    codFormaPago,
                    codProveedor,
                    fecAnticipo,
                    valorAnticipo,
                    estAnticipo,
                    descripcionAnt,
                    codMovCaja: null,
                    costoTransferencia,
                    codCabTransaccion: null,
                    estUsoAnticipo : 'P',
                    codCtaAnticipo : null,
                }

                const datosAsientoContable: ConAsientoContableCxpAnticipoInterface = {
                    codDepartamento,
                }

                const tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface = {
                    codTipoMov: COD_TIPO_MOV_VENTAS,
                    glosa     : GLOSA_ASIENTO_CONTABLE
                };
                
                const asientoContableAnticipoCab = this.buildAsientoContableAnticipoCab(
                    objAnticipo, 
                    datosAsientoContable,
                    tipoMovAsientoContable
                );

                const ObjFormasPago = {
                    codCuenta,
                    abono: valorAnticipo
                }
                
                const asientoContableFormasPagoDet = await this.buildAsientoContableFormasPagoDet(
                    cnxTran,
                    objAnticipo,
                    ObjFormasPago
                );

                let numInvocAntSecuencia = 0;

                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnxTran,
                    asientoContableAnticipoCab,
                    asientoContableFormasPagoDet,
                    numInvocAntSecuencia
                );

                objAnticipo.codCabTransaccion = codCabTransaccion;
                objAnticipo.codCtaAnticipo = asientoContableFormasPagoDet[0].codCuenta;
                if(codFormaPago == CXP_COD_FORMA_PAGO_EFECTIVO){
                    const datosAdicMovCaja: CajBankMovimientoCajaCabDatosAdicInterface = {
                        codCaja,
                        codEmpresa,
                        codRubro,
                        observacion: descripcionAnt,
                        codProveedor,
                        nroVale,
                        codCabTransaccion

                    }
                    const objMovCaja: CxpAnticipoFormaPagoEfectivoInterface = {
                        valPago: valorAnticipo.toString(),
                        codBanco,
                    }

                    objAnticipo.codMovCaja = await this.insertObjMovCaja(
                        cnxTran,
                        datosAdicMovCaja,
                        objMovCaja
                    );

                }
                const anticipo = await new CxpAnticipoComponent().insert(cnxTran, objAnticipo);
                if( codFormaPago == CXP_COD_FORMA_PAGO_CHEQUE || codFormaPago == CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS ){
                   
                    const ObjMovBancario: CxpAnticipoFormaPagoInterface = {
                        abono: valorAnticipo,
                        codBanco,
                        codCuenta,
                        codMaestroBancos,
                        formaPago: codFormaPago == CXP_COD_FORMA_PAGO_CHEQUE ? "Cheque": "Transferencia"
                    }

                    const datosAdic: BanMovBancarioCabDatosAdicInterface = {
                        codAnticipo: anticipo.codAnticipo,
                        codEmpresa,
                        codProveedor,
                        fecEmision: fecAnticipo,
                        codSucursal
                    }; 

                    await this.insertObjMovBancario(
                        cnxTran,
                        datosAdic,
                        ObjMovBancario,
                        codCabTransaccion
                    );

                }

                return {
                    codAnticipo: anticipo.codAnticipo
                }
                
            } catch (error) {
                throw error;
            }
        });
    }

    private async insertObjMovBancario(
        cnx: CnxInterface,
        datosAdic: BanMovBancarioCabDatosAdicInterface,
        ObjFormasPago: CxpAnticipoFormaPagoInterface,
        codCabTransaccion: string
    ) {
        try {
            const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
            const banMovBancarioDetComponent = new BanMovBancarioDetComponent();

            const { 
                codEmpresa,
                codProveedor,
                fecEmision,
                codSucursal,
                codAnticipo 
            } = datosAdic;

            const {
                codMaestroBancos,
                codBanco,
                abono,
                formaPago
            } = ObjFormasPago;

            const datosMaestroBanco = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                cnx,
                codEmpresa,
                codMaestroBancos
            )
            
            if (!datosMaestroBanco)
                throw new Error(NO_EXISTE_REGISTRO(`maestro banco: ${ codMaestroBancos }`));
                
            const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                cnx,
                codEmpresa,
                codProveedor
            );

            const { 
                razonSocial, 
                nombresApellidos, 
                codCuenta,
                codPersona
            } = datosProveedor;

            const nomProveedor      : string = razonSocial || `${ nombresApellidos }`;
        
            const payload: BanMovBancariaProcesoInterface = {
                codEmpresa,
                codMaestroBancos,
                codTipoMov           : COD_TIPO_MOV_CHEQUE,
                fecMovimiento        : String(fecEmision),
                nroCuentaBancaria    : String(datosMaestroBanco[0].cuentaBancaria),
                codBanco,
                codBeneficiario      : codProveedor,
                codMoneda            : COD_MONEDA_DOLAR,
                tipoBeneficiario     : COD_TIPO_PERSONA_PROVEEDOR,
                valorMovimiento      : abono,
                descripcionMovimiento: DESCRIPCION_MOV_BANCARIO_ANTICIPO(
                    codProveedor, 
                    nomProveedor,
                    formaPago,
                ),
                codCabTransaccion    ,
                estVerificado        : 'S',
                codRubroBanco        : COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ,
                estChequeDia         : 'S',
                codSucursal,
                estMovimiento        : 'A',
                tipoCheque           : 'PP',
                estEfectividad       : 'N',
                estCheque            : 'EM',
                codAnticipo,
                codCuenta,
                codPersona,
                estConciliacion       : "N",
                numPapeletaDeposito   : null,
                numComprobanteEgreso  : null,
                codCabTransaccionAnu  : null,
                nomBeneficiario       : null,
                fechaEntregaCheque    : null,
                nomOtros              : null,
                numNota               : null,
                codModulo             : null,
                codOpcion             : null,
                nroActual             : null,
                codAsientoEfectividad : null
            };

            const codMovBancos = await banMovBancarioCabComponent.insert(
                cnx,
                payload
            );

            const payloadDet: BanMovBancariaProcesoDetInterface = {
                codEmpresa,
                codMovBancos,
                secDetalleBancos: 1,
                codCuenta       : codCuenta,
                monto           : null,
                montoh          : abono,
                codCentroCosto  : null
            };

            await banMovBancarioDetComponent.insert(cnx, payloadDet);

            return true;

        } catch (error) {
            throw error;
        }
    }

    private buildAsientoContableAnticipoCab(
        asientoCab: CxpAnticipoCabIngresarInterface,
        datosAsientoContable: ConAsientoContableCxpAnticipoInterface,
        tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface
    ) {
        try {
            const {
                codEmpresa,
                fecAnticipo,
                valorAnticipo,
                codSucursal
            } = asientoCab;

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
                totMonedaLocalDebito : valorAnticipo,
                totMonedaLocalCredito: valorAnticipo,
                codSucursal,
                codDepartamento,
                fecEmision           : String(fecAnticipo),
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

    private async buildAsientoContableFormasPagoDet(
        cnx: CnxInterface,
        asientoCab: CxpAnticipoCabIngresarInterface,
        ObjFormasPago: CxpAnticipoFormaPagoInterface
    ) {
        try {
            const {
                codEmpresa,
                codProveedor,
                valorAnticipo
            } = asientoCab;

            const {
                codCuenta,
                abono
            } = ObjFormasPago;

            const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                cnx,
                codEmpresa,
                codProveedor
            );

            const { codCuentaAnticipo } = datosProveedor;
          
            let arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [
                {
                    codCuenta            : codCuentaAnticipo,
                    valMonedaLocalDebito : abono,
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                 },
                 {
                    codCuenta            : codCuenta,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: valorAnticipo,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                }
            ];

            return arrObjIngDetalle;

        } catch (error) {
            throw error;
        }
    }

    private async insertObjMovCaja(
        cnx: CnxInterface,
        datosAdic: CajBankMovimientoCajaCabDatosAdicInterface,
        ObjFormasPago: CxpAnticipoFormaPagoEfectivoInterface
    ) {
        try {
            const cajBankMovimientoCajaCabComponent = new CajBankMovimientoCajaCabComponent();
            const cajBankMovimientoCajDetComponent = new CajBankMovimientoCajDetComponent();

            const { 
                codEmpresa,
                codCaja,
                codRubro,
                codProveedor,
                observacion,
                nroVale,
                codCabTransaccion
            } = datosAdic;

            const {
               valPago,
            } = ObjFormasPago;

            const [dtsCajMov] = await cajBankMovimientoCajaCabComponent.getByNroVale(
                cnx,
                codEmpresa,
                codCaja,
                nroVale
            );

            if(dtsCajMov)
                throw new Error(VERIFICAR_NRO_VALE_UTILIZADO);

            const [dtsCaja] = await new CajaBankCajaComponent().getByCodCaja(
                cnx,
                codEmpresa,
                codCaja
            );

            if(dtsCaja.secNroVale == '' || dtsCaja.secNroVale == null)
                throw new Error(VALIDAR_NRO_VALE_EXISTA);

            if(valPago > dtsCaja.maxVale)
                throw new Error(VALOR_ANTICIPO_NO_EXCEDA_EL_MAXIMO_PERMITIDO);
            else if(valPago < dtsCaja.minVale)
                throw new Error(VALOR_ANTICIPO_NO_PUEDE_SER_MENOR_PERMITIDO);

            const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                cnx,
                codEmpresa,
                codProveedor
            );

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                codEmpresa,
                "cod_egreso_caja"
              );

            const { 
                razonSocial, 
                nombresApellidos, 
            } = datosProveedor;

            const nomProveedor : string = razonSocial || `${ nombresApellidos }`;
        
            const payload: CajBankMovimientoCajaCabProcesoInterface = {
                codEmpresa,
                codCaja,
                codRubro,
                codTipoMov         : valParametro,
                secMovimiento      : 1,
                monto              : Number(valPago),
                detalle            : `Anticipo en efectivo, Proveedor ${nomProveedor} ${observacion}` ,
                beneficiario       : null,
                codBeneficiario    : codProveedor,
                codMoneda          : COD_MONEDA_DOLAR,
                tipoBeneficiario   : COD_TIPO_PERSONA_PROVEEDOR,
                estUsoMovCaja      : "N",
                estTipoMov         : "E",
                recibiDe           : nomProveedor,
                horaMovimiento     : getHoraActualHelper(),
                fechaApertura      : getFechaActualHelper(),
                codCabTransaccion,
                nroVale,
                estVale: 'C',
                codModulo: 11,
                codOpcion: 3
            };

            const secMovimientosCaja = await cajBankMovimientoCajaCabComponent.insert(
                cnx,
                payload
            );

            const payloadDet: CajBankMoviminetoCajaDetProcesoInterface = {
                codEmpresa,
                secMovimientosCaja,
                secMovimientoCaja: 1,
                codTipoPago        : 21,
                valPago,
                codBanco: 0,
            };

            await cajBankMovimientoCajDetComponent.insert(cnx, payloadDet);

            return secMovimientosCaja;

        } catch (error) {
            throw error;
        }
    }
    
    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description  Actualiza anticipo, anula asiento contable , 
     * actualiza mov bancario cab - ( cheque- efectivo - transferencia bancaria)
     * actualiza mov caja cab y caj bank caja (efectivo)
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
                const codAnticipo       = Number(req.params.codAnticipo);
                const codUsuario        = global.usuarioSistema.codUsuario;

                const [datosAnticipo] = await new CxpAnticipoComponent().getByCodAnticipo(
                    cnxTran,
                    codEmpresa,
                    codAnticipo
                );
                
                const {
                    valorUsado,
                    codCabTransaccion,
                    estUsoAnticipo,
                    estConciliacion
                } = datosAnticipo;

                if(valorUsado > 0 || estUsoAnticipo == 'T')
                    throw new Error(NO_ANULAR_ANTICIPO_USADO);
                if(estConciliacion == 'S')
                    throw new Error(NO_ANULAR_ANTICIPO_CONCILIADO);

                const payload: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion,
                    codUsuarioAnu    : codUsuario
                };
    
                const respAsientoContable = await AsientoContableHelper.anular(cnxTran, payload);

                const cxpAnticipoModel = new CxpAnticipoModel;
                cxpAnticipoModel.estAnticipo = 'I';
                cxpAnticipoModel.codCabTransaccionAnu = respAsientoContable.asientoAnulacion;
                
                await new CxpAnticipoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codAnticipo,
                    cxpAnticipoModel
                );
                const datosAdic: CxpAnticipoDatosAdicInterface = {
                    codAnticipo,
                    codCabTransaccion,
                    codCabTransaccionAnu: respAsientoContable.asientoAnulacion
                };
                await this.anularFormasPago(
                    cnx,
                    codEmpresa,
                    datosAdic
                );
                return {
                    codAnticipo
                };

            } catch (error) {
                throw error;
            }
        });
    }

    private async anularFormasPago(
        cnx: CnxInterface,
        codEmpresa : number,
        datosAdic  : CxpAnticipoDatosAdicInterface
    ) {
        try {
            const {
                codAnticipo,
                codCabTransaccion,
                codCabTransaccionAnu
            } = datosAdic;
            
            const cxpAnticipoComponent = new CxpAnticipoComponent();
            const banMovBancarioCabComponent = new BanMovBancarioCabComponent();

            const datosDetAnticipo = await cxpAnticipoComponent.getByCodAnticipo(
                cnx,
                codEmpresa,
                codAnticipo
            )
            for(const detAnticipo of datosDetAnticipo){
                const {
                    codFormaPago,
                    codMovCaja
                } = detAnticipo;

                const [datosBankCaj] = await banMovBancarioCabComponent.getByCodCabTransaccion(
                    cnx,
                    codEmpresa,
                    codCabTransaccion
                );
                const fechaActual = new Date();

                const anio = fechaActual.getFullYear();
                const mes = (fechaActual.getMonth() + 1).toString().padStart(2, '0');
                const dia = fechaActual.getDate().toString().padStart(2, '0');

                const cajBankMovimientosBancosModel  = new CajBankMovimientosBancosModel;
                cajBankMovimientosBancosModel.estMovimiento = 'I';
                cajBankMovimientosBancosModel.estCheque = 'AN';
                cajBankMovimientosBancosModel.codCabTransaccionAnu = codCabTransaccionAnu;
                cajBankMovimientosBancosModel.fechaAnulacion = `${anio}-${mes}-${dia}`;

                switch (Number(codFormaPago)){
                    case CXP_COD_FORMA_PAGO_CHEQUE:
                        const { codMovBancos } = datosBankCaj;
                        await banMovBancarioCabComponent.update(
                            cnx,
                            codEmpresa,
                            codMovBancos,
                            cajBankMovimientosBancosModel
                        );
                        break;
                    case CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS:
                        await banMovBancarioCabComponent.update(
                            cnx,
                            codEmpresa,
                            codMovBancos,
                            cajBankMovimientosBancosModel
                        );
                        const { txtParametro:costoTransfOblig } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                            cnx,
                            codEmpresa,
                            'param_costo_transferencia_obligatorio'
                        );
                        if(costoTransfOblig != 'O'){
                            const [datosBan] = await banMovBancarioCabComponent.getByCodAnticipo(
                                cnx,
                                codEmpresa,
                                codAnticipo,
                            );
                            if(datosBan)
                                await banMovBancarioCabComponent.update(
                                    cnx,
                                    codEmpresa,
                                    datosBan.codMovBancos,
                                    cajBankMovimientosBancosModel
                                );
                        }
                        break;
                    case CXP_COD_FORMA_PAGO_EFECTIVO:
                        const [datosCajBank] = await new CajBankMovimientoCajaCabComponent().getBySecMovimientoCaja(
                            cnx,
                            codEmpresa,
                            codMovCaja
                        )
                        const {
                            estCruceVale,
                            monto,
                            codCaja
                        } = datosCajBank

                        if(estCruceVale == 'S')
                            throw new Error(NO_ANULAR_ANTICIPO_USADO);

                        const payload:CajBankMovimientoCajaActualizaInterface = {
                            estAnulado : 'S',
	                        codCabTransaccionAnulado: codCabTransaccionAnu,
                        }
                        await new CajBankMovimientoCajaCabComponent().updateAnulado(
                            cnx,
                            codEmpresa,
                            codMovCaja,
                            payload
                        );

                        await new CajaBankCajaComponent().updateValorActual(
                            cnx,
                            codEmpresa,
                            codCaja,
                            monto
                        );
                        break;
                }

            }

            return true;

        } catch (error) {
            throw error;
        }
    }
    
    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}