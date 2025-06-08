import { Request } from "express";
import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    ConNotaBalanceInterface, 
    ConNotaCondicionesInterface, 
    ConNotasUpdateInterface, 
    ConPlanCuentaGetAllInterface, 
    ConPlanCuentaProcesoInterface 
} from "../../../interfaces/financiero/contabilidad/conPlanCuenta.interface";
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import ConPlanCuentaComponent from './component';
import XLSX from 'xlsx';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import SeguridadHelper from "../../../helpers/seguridadHelper";
import { URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM } from "../../../globals/seguridad/urlEndpoints";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { ConPlanCuentaModel } from '../../../entities/conPlanCuentaModel';
import ConAsientoContableDetComponent from "../asiento-contable-det/component";
import { NO_SE_PUEDE_INACTIVAR_CUENTAS_CON_MOVIMIENTOS } from "../../../globals/financiero/mensajes";


export default class ConPlanCuentaController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    /**
     * @description Listar plan de cuenta por filtros
     * @param req 
     * @returns array
    */
    getAllCuentas(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as ConPlanCuentaGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);
    
            return new ConPlanCuentaComponent().getAllCuentas(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar cuentas por cod cuenta
     * @param req 
     * @returns ConPlanCuentaModel
    */
    async getByCodCuenta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCuenta         = Number(req.params.codCuenta);

            const [ datosCuenta ] = await new ConPlanCuentaComponent().getByCodCuenta(
                cnx,
                codEmpresa,
                codCuenta
            );

            if(!datosCuenta)
                throw new Error(NO_EXISTE_REGISTRO('cuenta'));
            
            return datosCuenta;
        } catch (error) {
            throw error;    
        }
    }

    /**
     * @description Autocomplete plan de cuenta
     * @param req 
     * @returns ConPlanCuentaModel
    */
    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);
    
            return new ConPlanCuentaComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
                throw error;
        }
    }

    /**
     * @description Autocomplete plan de cuenta por cuenta grupo
     * @param req 
     * @returns ConPlanCuentaModel
    */
    async getAutocompleteCuentaGrupo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.query.codEmpresa);
            const campoBusqueda     = String(req.query.campoBusqueda);
        
            return new ConPlanCuentaComponent().getAutocompleteCuentaGrupo(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete plan de cuenta por cuenta movimiento
     * @param req 
     * @returns ConPlanCuentaModel
    */
    async getAutocompleteCuentaMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.query.codEmpresa);
            const campoBusqueda     = String(req.query.campoBusqueda);
        
            return new ConPlanCuentaComponent().getAutocompleteCuentaMovimiento(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Combo plan de cuenta por cuentas de movimiento
     * @param req 
     * @returns ConPlanCuentaModel
    */
    async getComboCuentaMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.query.codEmpresa);
        
            return new ConPlanCuentaComponent().getComboCuentaMovimiento(cnx, codEmpresa);
        } catch (error) {
            throw error;
        }   
    }

    /**
     * @description Obtener siguiente numero de la cuenta larga
     * @param req 
     * @returns object
    */
    async getNextNroCuentaLargaByPadre(req: Request) {
        try {            
            const cnx: CnxInterface     = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codPadre              = Number(req.params.codPadre);

            const nroCuentaLarga = await new ConPlanCuentaComponent().getNextNroCuentaLargaByPadre(cnx, codEmpresa, codPadre);
            
            return {
                nroCuentaLarga
            };

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Combo nivel por numero de la cuenta larga
     * @param req 
     * @returns object
    */
    async getComboNivel(req: Request) {
        try {            
            const cnx: CnxInterface  = req.conn;
            const codEmpresa         = Number(req.query.codEmpresa);
            const totalNivel         = await new ConPlanCuentaComponent().getComboNivel(cnx, codEmpresa);

            return totalNivel;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cuenta por nro cuenta larga
     * @param req 
     * @returns object
     */
    async getByNroCuentaLarga(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const nroCuentaLarga    = req.params.nroCuentaLarga;

            const [ datosCuenta ] = await new ConPlanCuentaComponent().getByNroCuentaLarga(
                cnx,
                codEmpresa,
                nroCuentaLarga
            );

            if (!datosCuenta)
                throw new Error(NO_EXISTE_REGISTRO('cuenta'));
                
            return datosCuenta;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar plan de cuenta
     * @param req 
     * @returns codCuenta
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            const cnxTran: CnxInterface = {
                cnxConsulta: cnx.cnxConsulta,
                cnxProceso : conn 
            };
        
            const payload     = req.body as ConPlanCuentaProcesoInterface;
            
            
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_cuenta'
            );

            const conPlanCuentaModel        = payload as ConPlanCuentaModel;
            conPlanCuentaModel.codCuenta    = valParametro;

            const codCuenta   = await new ConPlanCuentaComponent().insert(cnxTran, payload);

            return { codCuenta };
        });
    }

    /**
     * @description Cargar datos (plan de cuenta) de archivo excel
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
                
                const conPlanCuentaComponent = new ConPlanCuentaComponent();
                                
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true });
                const arrNomHojas = archivo.SheetNames;                

                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[0]], { raw: false, dateNF: 'yyyy-mm-dd' });     
                
                const codEmpresa = Number(req.body.codEmpresa);
                
                let { valParametro: codCuenta } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_cuenta'
                );
                    
                for (const dato of arrDatos) { 
                    const payload: ConPlanCuentaProcesoInterface = {
                        codEmpresa,
                        codCuenta,
                        nomCuenta: dato.nomCuenta,
                        tipNivel: dato.tipNivel,
                        naturalezaCuenta: dato.naturalezaCuenta,
                        nivel: Number(dato.nivel),
                        tipDestinoCuenta: dato.tipDestinoCuenta,
                        nroCuentaLarga: dato.nroCuentaLarga,
                        padre: Number(dato.padre),
                        estReportarSuper: dato.estReportarSuper
                    };

                    await conPlanCuentaComponent.insert(cnxTran, payload);
                    codCuenta++;
                }   

                const payloadParam = {
                    valParametro: codCuenta
                };

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_cuenta',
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
     * @description Actualizar plan de cuenta
     * @param req 
     * @returns codCuenta
    */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codCuenta         = Number(req.params.codCuenta);
        const payload           = req.body as ConPlanCuentaProcesoInterface;

        const { estCuenta } = payload;

        if(estCuenta == 'I'){
            const dtsCuenta = await new ConAsientoContableDetComponent().getAllByCodCuenta(
                cnx,
                codEmpresa,
                codCuenta
            );
            if(dtsCuenta.length > 0)
                throw new Error(NO_SE_PUEDE_INACTIVAR_CUENTAS_CON_MOVIMIENTOS)
        }
        return new ConPlanCuentaComponent().update(
            cnx,
            codEmpresa,
            codCuenta,
            payload
        );
    }

    /**
     * @description Actualizar notas para sit. financiero y result. integral
     * @param req 
     * @returns codCuenta
    */
    updateNota(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa        = Number(req.params.codEmpresa);
                const codUsuario        = Number(req.params.codUsuario);
        
                const { 
                    fecDesdeBalance, 
                    fecHastaBalance, 
                    arrObjIngNotas, 
                    arrObjActNotas 
                } = req.body as ConNotasUpdateInterface;
        
                const objCondiciones: ConNotaCondicionesInterface = {
                    codEmpresa,
                    codUsuario,
                    fecDesdeBalance,
                    fecHastaBalance
                };

                if(arrObjIngNotas.length > 0)
                    await this.insertArrObjNotas(
                        cnxTran,
                        objCondiciones,
                        arrObjIngNotas
                    );

                if(arrObjActNotas.length > 0)
                    await this.updateArrObjNotas(
                        cnxTran,
                        objCondiciones,
                        arrObjActNotas
                    );

                return { codUsuario };
            } catch (error) {
                throw error;
            }
        });
    }

    private async insertArrObjNotas(
        cnx: CnxInterface,
        objCondiciones: ConNotaCondicionesInterface,
        arrObjIngNotas: ConNotaBalanceInterface[]
    ) {
        try {
            const {
                codEmpresa,
                codUsuario,
                fecDesdeBalance,
                fecHastaBalance
            } = objCondiciones;

            for (const nota of arrObjIngNotas) {
                nota.codEmpresa = codEmpresa;
                nota.codUsuario = codUsuario;
                nota.fecDesdeBalance = fecDesdeBalance;
                nota.fecHastaBalance = fecHastaBalance;

                await new ConPlanCuentaComponent().insertNota(cnx, nota);
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateArrObjNotas(
        cnx: CnxInterface,
        objCondiciones: ConNotaCondicionesInterface,
        arrObjActNotas: ConNotaBalanceInterface[]
    ) {
        try {
            const {
                codEmpresa,
                codUsuario,
                fecDesdeBalance,
                fecHastaBalance
            } = objCondiciones;
            const conPlanCuentaComponent = new ConPlanCuentaComponent();
            for (const nota of arrObjActNotas) {
                const [datos] = await conPlanCuentaComponent.getByNroCuentaLargaNota(
                    cnx,
                    codEmpresa,
                    nota.nroCuentaLarga
                )
                if(datos){

                    await conPlanCuentaComponent.updateNota(
                        cnx,
                        codEmpresa,
                        codUsuario,
                        fecDesdeBalance,
                        fecHastaBalance,
                        nota
                    );

                }else{
                    nota.codEmpresa = codEmpresa;
                    nota.codUsuario = codUsuario;
                    nota.fecDesdeBalance = fecDesdeBalance;
                    nota.fecHastaBalance = fecHastaBalance;
                    await conPlanCuentaComponent.insertNota(cnx, nota);
                }
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Eliminar plan de cuenta (forma logica) 
     * @param req 
     * @returns codCuenta
    */
    delete(req: Request) {
        const cnx: CnxInterface     = req.conn;
        const codEmpresa            = Number(req.params.codEmpresa);
        const codCuenta             = Number(req.params.codCuenta);

        return new ConPlanCuentaComponent().delete(
            cnx,
            codEmpresa,
            codCuenta
        );
    }
}