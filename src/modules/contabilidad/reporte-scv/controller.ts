import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { EntityManager } from 'typeorm';
import { getFechaActualHelper } from '../../../helpers/fechasHelper';
import { 
    ConReporteSCVCondDatosContablesInterface, 
    ConReporteSCVCondCasasValoresInterface 
} from '../../../interfaces/financiero/contabilidad/conReporteSCV.interface';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { URL_EMPRESA } from '../../../globals/seguridad/urlEndpoints';
import ConReporteSCVComponent from './component';
import { EMPRESA_SIN_MERCADO_VALOR } from '../../../globals/financiero/mensajes';
import XLSX from 'xlsx';
import { ConReporteSCVCargaExcelInterface } from '../../../interfaces/financiero/contabilidad/conReporteSCV.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class ConReporteSCVController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Listar registros reporte scv por fec corte
     * @param req 
     * @returns array
     */
     async getAllByFecCorte(req: Request) {
        try {
            const cnx:CnxInterface = req.conn;
            const fecCorte         = String(req.params.fecCorte);

            return new ConReporteSCVComponent().getAllByFecCorte(cnx, fecCorte);
        } catch (error) {
            throw error;
        }   
    }

    /**
     * @description Listar registros cumplimiento por fec corte
     * @param req 
     * @returns array
     */
    async getAllCumplimientoByCondiciones(req: Request) {
        try {
            const cnx:CnxInterface = req.conn;
            const codEmpresa       = Number(req.params.codEmpresa);
            const fecCorte         = String(req.params.fecCorte);

            return new ConReporteSCVComponent().getAllCumplimientoByCondiciones(
                cnx,
                codEmpresa,
                fecCorte
            );
        } catch (error) {
            throw error;
        }   
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Cargar datos de archivo excel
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
                
                const conReporteSCVComponent = new ConReporteSCVComponent();

                const codEmpresa = Number(req.body.codEmpresa);
                                
                const archivo     = XLSX.readFile(req.file.path, { type: 'binary', cellText: false, cellDates: true });
                const arrNomHojas = archivo.SheetNames;                

                const arrDatos: any[] = XLSX.utils.sheet_to_json(archivo.Sheets[arrNomHojas[0]], { raw: false, dateNF: 'yyyy-mm-dd' });

                const { txtParametro: prmSaldoCeroSCV } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnxTran, 
                    codEmpresa, 
                    'param_saldos_cero_scv'
                );           
                
                await conReporteSCVComponent.hardDelete(cnxTran, codEmpresa);

                let inc = 1;
                for (const dato of arrDatos) { 
                    const payload: ConReporteSCVCargaExcelInterface = {
                        codEmpresa,
                        secDetalle    : inc,
                        fecCorte      : dato.fechaCorte,
                        nroCuentaLarga: dato.nroCuentaLarga,
                        saldo         : Number(dato.saldoAFecha),
                        estado        : dato.exportarSN
                    };
                    
                    if (prmSaldoCeroSCV === 'S' && payload.estado.trim() === 'S') {
                        await conReporteSCVComponent.insert(cnxTran, payload);
                        inc++;
                    }
                    else if (payload.estado.trim() === 'S' && payload.saldo > 0) {
                        await conReporteSCVComponent.insert(cnxTran, payload);
                        inc++;
                    }
                }   

                return {
                    codEmpresa
                };
            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Procesar el reporte scv
     * @param req 
     * @returns object
     */
    procesar(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const {
                    codEmpresa,
                    fecCorte
                } = req.body as ConReporteSCVCondDatosContablesInterface;

                let codMercadoValores = null;
                
                try {   
                    const { data: { data: datosEmpresa } } = await SeguridadHelper.getByCod(URL_EMPRESA, codEmpresa);
                    codMercadoValores = datosEmpresa.codMercadoValores;
                } catch (error) {
                    codMercadoValores = null;
                }

                const conReporteSCVComponent = new ConReporteSCVComponent();

                const fecActual  = getFechaActualHelper();
                const codUsuario = global.usuarioSistema.codUsuario;

                switch (codMercadoValores) {
                    case 1:
                        const objCondiciones1: ConReporteSCVCondDatosContablesInterface = {
                            codEmpresa,
                            fecCorte,
                            codUsuario,
                            fecActual
                        };
                        
                        conReporteSCVComponent.procesarDatosContables(cnxTran, objCondiciones1);
                        break;
                    case 2:
                        const objCondiciones2: ConReporteSCVCondCasasValoresInterface = {
                            codEmpresa,
                            fecCorte,
                            codUsuario,
                            fecActual,
                            codMercadoValores
                        };

                        conReporteSCVComponent.procesarDatosContablesCasasValores(cnxTran, objCondiciones2);
                        break;
                    default:
                        throw new Error(EMPRESA_SIN_MERCADO_VALOR);
                }

                return {
                    fecCorte
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    update(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

}