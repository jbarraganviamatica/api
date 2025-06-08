import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegBancoGetAllInterface, SegBancoProcesoInterface } from '../../../interfaces/financiero/bancos/segBanco.interface';
import SegBancoComponent from './component';
import XLSX from 'xlsx';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM } from '../../../globals/seguridad/urlEndpoints';
import { SegBancoModel } from '../../../entities/segBancoModel';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { EXISTE_UN_BANCO_CON_ESTE_RUC } from '../../../globals/bancos/mensajes';


export default class SegBancoController implements ControllerInterface {
    
    /**
     * @description Listar bancos por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as SegBancoGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new SegBancoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar bancos por codBanco
     * @param req 
     * @returns SegBancoModel
    */
    async getByCodBanco(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codBanco          = Number(req.params.codBanco);

            const [ datosBanco ] = await new SegBancoComponent().getByCodBanco(
                cnx,
                codEmpresa,
                codBanco
            );

            if(!datosBanco)
                throw new Error(NO_EXISTE_REGISTRO('banco'));
            
            return datosBanco;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete bancos
     * @param req 
     * @returns SegBancoModel
    */
    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new SegBancoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete bancos con ctas bancarias y num cheques 
     * @param req 
     * @returns array
    */
    async getAutocompleteCtasBancariasNumCheque(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = req.params.campoBusqueda;

            return new SegBancoComponent().getAutocompleteCtasBancariasNumCheque(
                cnx, 
                codEmpresa, 
                campoBusqueda
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Autocomplete bancos con maestro bancos
     * @param req 
     * @returns array
    */
     async getAutocompleteMaestroBancos(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = req.params.campoBusqueda;

            return new SegBancoComponent().getAutocompleteMaestroBancos(
                cnx, 
                codEmpresa, 
                campoBusqueda
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete bancos tipos cuenta 
     * @param req 
     * @returns array
    */
    async getAutocompleteTiposCuenta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = req.params.campoBusqueda;

            return new SegBancoComponent().getAutocompleteTiposCuenta(
                cnx, 
                codEmpresa, 
                campoBusqueda
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar banco
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            const cnxTran: CnxInterface = {
                cnxConsulta: cnx.cnxConsulta,
                cnxProceso : conn 
            };

            const payload    = req.body as SegBancoProcesoInterface;

            const {
                rucBanco,
                codEmpresa
            } = payload;

            const [dtsBanco] = await new SegBancoComponent().getByRuc(
                cnxTran,
                codEmpresa,
                rucBanco
            );

            if(dtsBanco)
                throw new Error(EXISTE_UN_BANCO_CON_ESTE_RUC(rucBanco));

            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_banco'
            );
    
            const segBancoModel               = payload as SegBancoModel;
            segBancoModel.codBanco            = valParametro;

            const codBanco   = await new SegBancoComponent().insert(cnxTran, payload);

            return {
                codBanco
            };
        });
    }

    /**
     * @description Cargar datos (banco) de archivo excel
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
                
                const segBancoComponent = new SegBancoComponent();
                                
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true });
                const arrNomHojas = archivo.SheetNames;                

                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[0]], { raw: false, dateNF: 'yyyy-mm-dd' });     
                
                const codEmpresa = Number(req.body.codEmpresa);
                
                let { valParametro: codBanco } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_banco'
                );
                    
                for (const dato of arrDatos) { 
                    const payload: SegBancoProcesoInterface = {
                        codEmpresa,
                        codBanco,
                        nomBanco: dato.nomBanco,
                        siglasBanco: dato.siglasBanco,
                        estBanco: dato.estado
                    };
                    await segBancoComponent.insert(cnxTran, payload);
                    codBanco++;
                }   

                const payloadParam = {
                    valParametro: codBanco
                };

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_banco',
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
     * @description Actualizar banco
     * @param req 
     * @returns object
    */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codBanco          = Number(req.params.codBanco);

        const payload = req.body as SegBancoProcesoInterface;

        const {
            rucBanco,
        } = payload;

        const [dtsBanco] = await new SegBancoComponent().getByRuc(
            cnx,
            codEmpresa,
            rucBanco
        );

        if(dtsBanco && dtsBanco.codBanco != codBanco)
            throw new Error(EXISTE_UN_BANCO_CON_ESTE_RUC(rucBanco));

        await new SegBancoComponent().update(
            cnx,
            codEmpresa,
            codBanco,
            payload
        );

        return {
            codBanco
        };
    }

    /**
     * @description Eliminar banco (forma logica) 
     * @param req 
     * @returns object
    */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codBanco          = Number(req.params.codBanco);

        await new SegBancoComponent().delete(
            cnx,
            codEmpresa,
            codBanco
        );

        return {
            codBanco
        };
    }
}