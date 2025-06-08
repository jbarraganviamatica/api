import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { ConRubroBancoGetAllInterface, ConRubroBancoProcesoInterface } from '../../../interfaces/financiero/bancos/conRubroBanco.interface';
import ConRubroBancoComponent from './component';
import XLSX from 'xlsx';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM } from '../../../globals/seguridad/urlEndpoints';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { CajBankRubroBancoModel } from '../../../entities/cajBankRubroBancoModel';

export default class ConRubroBancoController implements ControllerInterface {
    
    /**
     * @description Listar rubro bancos por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as ConRubroBancoGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new ConRubroBancoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar rubro bancos por codRubroBanco
     * @param req 
     * @returns CajBankRubroBancoModel
    */
    async getByCodRubroBanco(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codRubroBanco     = Number(req.params.codRubroBanco);

            const [ datosRubroBanco ] = await new ConRubroBancoComponent().getByCodRubroBanco(
                cnx,
                codEmpresa,
                codRubroBanco
            );

            if(!datosRubroBanco)
                throw new Error(NO_EXISTE_REGISTRO('rubro banco'));
            
            return datosRubroBanco;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete rubro bancos
     * @param req 
     * @returns CajBankRubroBancoModel
    */
    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new ConRubroBancoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar rubro banco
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

            const payload       = req.body as ConRubroBancoProcesoInterface;

            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_rubro_banco'
            );
    
            const cajBankRubroBancoModel               = payload as CajBankRubroBancoModel;
            cajBankRubroBancoModel.codRubroBanco       = valParametro;
            
            const codRubroBanco = await new ConRubroBancoComponent().insert(cnxTran, payload);

            return {
                codRubroBanco
            };
        });
    }

    /**
     * @description Cargar datos (rubro banco) de archivo excel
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
                
                const conRubroBancoComponent = new ConRubroBancoComponent();

                
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true });
                const arrNomHojas = archivo.SheetNames;                
                
                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[1]], { raw: false, dateNF: 'yyyy-mm-dd' });     
                
                const codEmpresa = Number(req.body.codEmpresa);
                
                let { valParametro: codRubroBanco } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_rubro_banco'
                );
                
                for (const dato of arrDatos) { 
                    const payload: ConRubroBancoProcesoInterface = {
                        codEmpresa,
                        codRubroBanco,
                        tipoRubroBanco: dato.tipoRubroBanco,
                        nomRubroBanco: dato.nomRubroBanco,
                        codCuenta: Number(dato.codCuenta),
                        estado: dato.estado
                    };
                    await conRubroBancoComponent.insert(cnxTran, payload);
                    codRubroBanco++;
                }
                
                const payloadParam = {
                    valParametro: codRubroBanco
                };

                await SeguridadHelper.update(
                    URL_EMPRESA_PARAMETRO_UPDATE_VAL_PARAM,
                    codEmpresa, 
                    'cod_rubro_banco',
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
     * @description Actualizar rubro banco
     * @param req 
     * @returns object
    */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codRubroBanco     = Number(req.params.codRubroBanco);

        const payload = req.body as ConRubroBancoProcesoInterface;

        await new ConRubroBancoComponent().update(
            cnx,
            codEmpresa,
            codRubroBanco,
            payload
        );

        return {
            codRubroBanco
        };
    }

    /**
     * @description Eliminar rubro banco (forma logica) 
     * @param req 
     * @returns object
    */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codRubroBanco     = Number(req.params.codRubroBanco);

        await new ConRubroBancoComponent().delete(
            cnx,
            codEmpresa,
            codRubroBanco
        );

        return {
            codRubroBanco
        };
    }
}