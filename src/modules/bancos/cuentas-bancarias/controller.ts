import { Request } from 'express';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { EntityManager } from 'typeorm';
import BanChequeraComponent from '../chequera/component';
import BanCuentasBancariasComponent from './component';
import { 
    BanChequeraClavesInterface, 
    BanChequeraProcesoInterface 
} from '../../../interfaces/financiero/bancos/banChequera.interface';
import { 
    BanCtasBancariasActualizarInterface,
    BanCtasBancariasClavesInterface, 
    BanCtasBancariasGetAllInterface, 
    BanCtasBancariasIngresarInterface,
    BanCtasBancariasProcesoInterface
} from '../../../interfaces/financiero/bancos/banCuentasBancarias.interface';
import XLSX from 'xlsx';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM } from '../../../globals/seguridad/urlEndpoints';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { CajBankMaestroBancosModel } from '../../../entities/cajBankMaestroBancoModel';

export default class BanCuentasBancariasController implements ControllerInterface {
    
    /**
     * @description Listar cuentas bancarias por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as BanCtasBancariasGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new BanCuentasBancariasComponent().getAll(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar cuentas bancarias por cod cuenta corriente, ahorro y emisor
     * @param req 
     * @returns CajBankMaestroBancosModel
    */
    async getByCodMaestroBancos(req: Request) {
        try {
            const cnx: CnxInterface     = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codMaestroBancos      = Number(req.params.codMaestroBancos);

            const [ datosCtaBancaria ] = await new BanCuentasBancariasComponent().getByCodMaestroBancos(
                cnx,
                codEmpresa,
                codMaestroBancos
            );

            if(!datosCtaBancaria)
                throw new Error(NO_EXISTE_REGISTRO('cuenta ahorro o emisor'));
            
            return datosCtaBancaria;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete cuentas bancarias
     * @param req 
     * @returns array
    */

    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new BanCuentasBancariasComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete cuentas bancarias tipo cuenta corriente
     * @param req 
     * @returns array
    */

    async getAutocompleteTipoCtaCorriente(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new BanCuentasBancariasComponent().getAutocompleteTipoCtaCorriente(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar tipo de cuentas por cod tabla para combo
     * @param req 
     * @returns array
    */
    async getComboTipoCuenta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codTabla          = Number(req.params.codTabla);
    
            const datosTablasVarias = await new BanCuentasBancariasComponent().getComboTipoCuenta(cnx, codTabla);

            if(!datosTablasVarias)
                throw new Error(NO_EXISTE_REGISTRO('tablas varias'));
                                    
            return datosTablasVarias;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar cuentas bancarias y det chequera
     * @param req 
     * @returns object
    */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const {
            cabecera,
            chequera
        } = req.body as BanCtasBancariasIngresarInterface;

        const { codEmpresa } = cabecera;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso: conn
                };                

                const codMaestroBancos = await new BanCuentasBancariasComponent().insertCtaBancaria(cnxTran, cabecera);

                const objClaves: BanCtasBancariasClavesInterface = {
                    codEmpresa,
                    codMaestroBancos
                };

                if(cabecera.tipoCuenta === 'C')
                    await this.insertChequera(
                        cnxTran,
                        objClaves,
                        chequera
                    );

                return { codMaestroBancos };
            } catch (error) {
                throw error;
            }
        });
    }

    private async insertChequera (
        cnx: CnxInterface,
        objClaves: BanCtasBancariasClavesInterface,
        chequera: BanChequeraProcesoInterface
    ) { 
        try {
            const banChequeraComponent = new BanChequeraComponent();

            const { codEmpresa, codMaestroBancos } = objClaves;

            const cuenta            = chequera;
            cuenta.codEmpresa       = codEmpresa;
            cuenta.codMaestroBancos = codMaestroBancos;

            await banChequeraComponent.insertChequera(cnx, cuenta);

            return true;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Cargar datos (cuentas bancarias) de archivo excel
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
                
                const banCuentasBancariasComponent = new BanCuentasBancariasComponent();
                const banChequeraComponent = new BanChequeraComponent();

                                
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true});
                const arrNomHojas = archivo.SheetNames;                

                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[2]], { raw: false, dateNF: 'yyyy-mm-dd' });     
                
                const codEmpresa = Number(req.body.codEmpresa);
                
                let { valParametro: codMaestroBancos } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnxTran,
                    codEmpresa,
                    'cod_maestro_bancos'
                );

                let { valParametro: codChequera } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnxTran,
                    codEmpresa,
                    'cod_chequera'
                );
                    
                for (const dato of arrDatos) { 
                    const payload: BanCtasBancariasProcesoInterface = {
                        codEmpresa,
                        codMaestroBancos,
                        codChequera,
                        codBanco: Number(dato.codBanco),
                        localidadCuenta: dato.localidadCuenta,
                        tipoCuenta: dato.tipoCuenta,
                        codCuenta: Number(dato.codCuenta),
                        nroCuentaBancaria: Number(dato.nroCuentaBancaria),
                        fecApertura: dato.fecApertura,
                        nroSerieInicial: Number(dato.nroSerieInicial),
                        nroSerieFinal: Number(dato.nroSerieFinal),
                        nroActual: Number(dato.nroActual),
                        estadoCheque: 'A'
                    };

                    await banCuentasBancariasComponent.insert(cnxTran, payload);
                    codMaestroBancos++;

                    await banChequeraComponent.insert(cnxTran, payload);
                    codChequera++;
                }   

                const payloadParam = {
                    valParametro: codMaestroBancos
                };

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_maestro_bancos',
                    payloadParam
                );

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_chequera',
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
     * @description Actualizar cuentas bancarias y det chequera
     * @param req 
     * @returns object
    */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa           = Number(req.params.codEmpresa);
        const codMaestroBancos     = Number(req.params.codMaestroBancos);

        const { cabecera, chequera } = req.body as BanCtasBancariasActualizarInterface;        

        const actChequera = chequera;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso: conn
                };

                await new BanCuentasBancariasComponent().update(
                    cnxTran,
                    codEmpresa,
                    codMaestroBancos,
                    cabecera
                );

                const objClaves: BanCtasBancariasClavesInterface = {
                    codEmpresa,
                    codMaestroBancos,
                };

                if(cabecera.tipoCuenta === 'C') {
                    await this.updateChequera(
                        cnxTran,
                        objClaves,
                        actChequera
                    );
                } else {
                    await new BanCuentasBancariasComponent().update(
                        cnxTran,
                        codEmpresa,
                        codMaestroBancos,
                        cabecera
                    );
                }

                return { codMaestroBancos };

            } catch (error) {
                throw error;
            }
        });
    }

    private async updateChequera (
        cnx: CnxInterface,
        objClaves: BanCtasBancariasClavesInterface,
        actChequera: BanChequeraProcesoInterface
    ) {
        try {
            const banChequeraComponent = new BanChequeraComponent();

            const cuentaDet = actChequera; 
            
            const objCondiciones: BanChequeraClavesInterface = {
                ...objClaves,
                codChequera: cuentaDet.codChequera
            };                    

            await banChequeraComponent.updateByCods(
                cnx,
                objCondiciones,
                cuentaDet
            );

            return true;
        } catch (error) {
            throw error;
        }
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
}