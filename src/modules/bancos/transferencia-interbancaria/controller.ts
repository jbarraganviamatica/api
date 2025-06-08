import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { 
    ConAsientoContableTransferenciaInterInterface, 
    ConTransferenciaInterDatosAdicInterface, 
    ConTransferenciaInterGetAllInterface, 
    ConTransferenciaInterProcesoInterface 
} from '../../../interfaces/financiero/bancos/conTransferenciaInter.interface';
import ConTransferenciasInterComponent from './component';
import { 
    ConAsientoContableAnularInterface,
    ConAsientoContableCabProcesoInterface, 
    ConAsientoContableCabTipoMovInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { GLOSA_ASIENTO_CONTABLE_TRANSF_INTERBANCARIA } from '../../../globals/bancos/mensajes';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import { ConTipoAsientoContableEnum } from '../../../enum/conAsientoContableEnum';
import { 
    COD_MONEDA_DOLAR, 
    COD_RUBRO_BANCO_TRANSFERENCIA, 
    COD_TIPO_MOV_TRANSFERENCIA_BANCARIA, 
    COD_TIPO_MOV_NOT_CREDITO_BCO, 
    COD_TIPO_MOV_NOT_DEBITO_BCO 
} from '../../../globals/configuracion/environment';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import BanCuentasBancariasComponent from '../cuentas-bancarias/component';
import BanMovBancarioCabComponent from '../movimientos-bancarios-cab/component';
import BanMovBancarioDetComponent from '../movimientos-bancarios-det/component';
import { BanMovBancariaProcesoInterface } from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { BanMovBancariaProcesoDetInterface } from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
import ConTipoMovimientoComponent from '../../contabilidad/tipo-movimiento/component';


export default class ConTransferenciasInterController implements ControllerInterface {
   
    /**
     * @description Lista transferencia interbancaria por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as ConTransferenciaInterGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new ConTransferenciasInterComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista transferencia interbancaria por codTransferencia
     * @param req 
     * @returns object
    */
    async getByCodTransferenciaInter(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTransferencia  = Number(req.params.codTransferencia);

            const [ datosTransInter ] = await new ConTransferenciasInterComponent().getByCodTransferenciaInter(
                cnx,
                codEmpresa,
                codTransferencia
            );

            if(!datosTransInter)
                throw new Error(NO_EXISTE_REGISTRO('transferencia interbancaria'));
            
            return datosTransInter;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar transferencia interbancaria
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn 
                };

                const payload           = req.body as ConTransferenciaInterProcesoInterface;
                const {
                    codDepartamento,
                    descripcion,
                    codEmpresa
                } = payload
           
                const codTransferencia  = await new ConTransferenciasInterComponent().insert(cnxTran, payload);
            
                const datosAsientoContable = {
                    codDepartamento,
                }

                const tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface = {
                    codTipoMov: COD_TIPO_MOV_TRANSFERENCIA_BANCARIA                ,
                    glosa     : GLOSA_ASIENTO_CONTABLE_TRANSF_INTERBANCARIA(codTransferencia,descripcion)
                };

                const asientoContableTransferenciaCab = this.buildAsientoContableTransferenciaCab(
                    payload, 
                    datosAsientoContable,
                    tipoMovAsientoContable
                );
            
                const asientoContableFacturaDet = await this.buildAsientoContableTransferenciaDet(
                    cnxTran,
                    payload
                );

                const [datosMov] = await new  ConTipoMovimientoComponent().getByCodTipoMovimiento(
                    cnxTran,
                    codEmpresa,
                    COD_TIPO_MOV_TRANSFERENCIA_BANCARIA
                )
            
                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnxTran,
                    asientoContableTransferenciaCab,
                    asientoContableFacturaDet,
                );

                payload.codCuenta = asientoContableFacturaDet[0]?.codCuenta;
                payload.descripcion = tipoMovAsientoContable.glosa;
              
                await this.insertMovimientoBancos(
                    cnxTran,
                    codCabTransaccion,
                    datosMov.secuenciaMovimiento,
                    payload
                );

                return {
                    codTransferencia
                };
            } catch (error) {
                throw error;
            }
        });
    }

    private buildAsientoContableTransferenciaCab(
        transfInterbancariaCab: ConTransferenciaInterProcesoInterface,
        datosAsientoContable: ConAsientoContableTransferenciaInterInterface,
        tipoMovAsientoContable: ConAsientoContableCabTipoMovInterface
    ) {
        try {
            const {
                codEmpresa,
                fechaTransferencia,
                monto,
                codSucursal
            } = transfInterbancariaCab;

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
                totMonedaLocalDebito : monto,
                totMonedaLocalCredito: monto,
                codSucursal,
                codDepartamento,
                fecEmision           : String(fechaTransferencia),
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

    private async buildAsientoContableTransferenciaDet(
        cnx: CnxInterface,
        transfInterbancariaCab: ConTransferenciaInterProcesoInterface,
    ) {
        try {
            const {
                codEmpresa,
                monto,
                codMaestroBancoDeb,
                codMaestroBancoCre,
            } = transfInterbancariaCab;

            let codCuentaCre = null;
            let codCuentaDeb = null;

            const arrBancosMaestros = [codMaestroBancoCre, codMaestroBancoDeb]
           
            for(let i=0; i < arrBancosMaestros.length; i++){
               
                const [ datosBanco  ] = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                    cnx,
                    codEmpresa,
                    arrBancosMaestros[i]
                );
                if (!datosBanco)
                    throw new Error(NO_EXISTE_REGISTRO(`maestro banco ${i == 0 ? 'Cre' : 'Deb'}: ${ arrBancosMaestros[i] }`));
                
                i == 0 ? codCuentaCre = datosBanco.cuentaContable : codCuentaDeb = datosBanco.cuentaContable;
            }
            const arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [
                {
                    codCuenta            : codCuentaCre,
                    valMonedaLocalDebito : monto,
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                },

                {
                    codCuenta            : codCuentaDeb,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: monto,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                }
            ]            
            return arrObjIngDetalle;

        } catch (error) {
            throw error;
        }
    }
    
    private async insertMovimientoBancos(
        cnx: CnxInterface,
        codCabTransaccion: string,
        secMovimiento: number,
        payload: ConTransferenciaInterProcesoInterface,
    ) {
        try {
            const {
                codEmpresa,
                cuentaCre,
                cuentaDeb,
                codMaestroBancoDeb,
                codMaestroBancoCre,
                codSucursal,
                codBancoCre,
                codBancoDeb,
                monto,
                fechaTransferencia,
                descripcion,
                nomBancoCre,
                nomBancoDeb,
                codCuenta,
            } = payload

            
            const arrMovBancarios: ConTransferenciaInterDatosAdicInterface[]= [ 
                {
                    codCuenta: cuentaDeb,
                    codBanco: codBancoDeb,
                    nomBanco: nomBancoDeb,
                    codMaestroBanco: codMaestroBancoDeb,
                    codTipoMov: COD_TIPO_MOV_NOT_DEBITO_BCO,
                    numComprobanteEgreso : secMovimiento
                },
                {
                    codCuenta: cuentaCre,
                    codBanco: codBancoCre,
                    nomBanco: nomBancoCre,
                    codMaestroBanco: codMaestroBancoCre,
                    codTipoMov: COD_TIPO_MOV_NOT_CREDITO_BCO,
                    numComprobanteEgreso : Number(codCabTransaccion)
                },
            ];
            
            const banMovBancarioCabComponent = new BanMovBancarioCabComponent();
            const banMovBancarioDetComponent = new BanMovBancarioDetComponent();
            let cont = 0;
            const arrCodMovBancos = []; 

            for(const movBancario of arrMovBancarios){
                const banMovCab : BanMovBancariaProcesoInterface = {
                    codEmpresa,
                    codMaestroBancos: movBancario.codMaestroBanco,
                    codRubroBanco : COD_RUBRO_BANCO_TRANSFERENCIA,
                    codSucursal,
                    codTipoMov : movBancario.codTipoMov,
                    fecMovimiento: fechaTransferencia,
                    nroCuentaBancaria: movBancario.codCuenta,
                    codBanco: movBancario.codBanco,
                    codMoneda: COD_MONEDA_DOLAR,
                    tipoBeneficiario: 6,
                    valorMovimiento: monto,
                    descripcionMovimiento : descripcion,
                    codCabTransaccion,
                    estMovimiento: 'A',
                    numComprobanteEgreso : String(movBancario.numComprobanteEgreso),
                    nomOtros: movBancario.nomBanco,
                    estCheque: 'EM',
                    estConciliacion : null,
                    monto: null,
                    montoh: null,
                    codAnticipo: null,
                    codBeneficiario: null,
                    codCuenta: null,
                    codPersona          : null,
                    numPapeletaDeposito : null,
                    codCabTransaccionAnu: null,
                    nomBeneficiario     : null,
                    fechaEntregaCheque  : null,
                    estVerificado       : null,
                    estChequeDia        : null,
                    tipoCheque          : null,
                    estEfectividad      : null,
                    numNota             : null,
                    codModulo           : null,
                    codOpcion           : null,
                    nroActual           : null,
                    codAsientoEfectividad: null
                }

                const codMovBancos = await banMovBancarioCabComponent.insert(
                    cnx,
                    banMovCab,
                    cont
                )
                arrCodMovBancos.push(codMovBancos);
               
                const banMovDet : BanMovBancariaProcesoDetInterface = {
                    codEmpresa,
                    secDetalleBancos : 1,
                    codMovBancos,
                    codCuenta,
                    monto : cont == 0 ? monto : 0,
                    montoh: cont == 1 ? monto : 0,
                    codCentroCosto   : null
                }

                await banMovBancarioDetComponent.insert(
                    cnx,
                    banMovDet
                )
                cont++;
            }
            payload.codMovNd = arrCodMovBancos[0];
            payload.codMovNc = arrCodMovBancos[1];
            
            await new ConTransferenciasInterComponent().insert(cnx, payload);
            
            return true;

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Anula transferencia interbancaria, asiento contable y movimientos bancos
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
                const codTransferencia  = Number(req.params.codTransferencia);
                const codUsuario        = global.usuarioSistema.codUsuario;
                
                const conTransferenciasInterComponent = new ConTransferenciasInterComponent();

                const [datos] = await conTransferenciasInterComponent.getByCodTransferenciaInter(
                    cnxTran,
                    codEmpresa,
                    codTransferencia
                )

                await conTransferenciasInterComponent.delete(
                    cnxTran,
                    codEmpresa,
                    codTransferencia
                )

                const {
                    codMovNd,
                    codMovNc
                } = datos

                const [datosBanMov] = await new BanMovBancarioCabComponent().getByCodMovBancario(
                    cnxTran,
                    codEmpresa,
                    codMovNd
                )

                const {
                    codCabTransaccion
                } = datosBanMov

                const payload: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion,
                    codUsuarioAnu    : codUsuario
                };

                const respAsientoContable = await AsientoContableHelper.anular(cnxTran, payload);
                
                const objBanMov = new CajBankMovimientosBancosModel();
                objBanMov.estMovimiento = 'I'
                objBanMov.asientoAsignacionAnu = respAsientoContable.asientoAnulacion;
                
                await new BanMovBancarioCabComponent().update(
                    cnxTran,
                    codEmpresa,
                    codMovNd,
                    objBanMov
                )

                await new BanMovBancarioCabComponent().update(
                    cnxTran,
                    codEmpresa,
                    codMovNc,
                    objBanMov
                )

                return {
                    codTransferencia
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

    
}