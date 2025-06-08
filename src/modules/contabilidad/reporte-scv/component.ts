import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    ConReporteSCVCondDatosContablesInterface, 
    ConReporteSCVCondCasasValoresInterface, 
    ConReporteSCVCargaExcelInterface 
} from '../../../interfaces/financiero/contabilidad/conReporteSCV.interface';
import ConReporteSCVRepository from './repository';
import { ConReporteSCVModel } from '../../../entities/conReporteSCVModel';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class ConReporteSCVComponent implements ComponentInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByFecCorte(cnx: CnxInterface, fecCorte: string) {
        try {
            const conReporteSCVRepository = new ConReporteSCVRepository();

            const datosListado = await conReporteSCVRepository.getAllByFecCorte(cnx.cnxConsulta, fecCorte);

            const [ datosTotalRegistros ] = await conReporteSCVRepository.getAllCountByFecCorte(cnx.cnxConsulta, fecCorte);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    } 

    async getAllCumplimientoByCondiciones(
        cnx: CnxInterface, 
        codEmpresa: number,
        fecCorte: string
    ) {
        try {
            const conReporteSCVRepository = new ConReporteSCVRepository();

            const { txtParametro: prmSaldoCeroSCV } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx, 
                codEmpresa, 
                'param_saldos_cero_scv'
            );

            let objCondiciones = this.buildCondicionesGetAllCumplimiento(
                fecCorte, 
                prmSaldoCeroSCV, 
                true
            );

            const datosListado = await conReporteSCVRepository.getAllCumplimientoByCondiciones(
                cnx.cnxConsulta,
                objCondiciones.condicionesWhereT1,
                objCondiciones.condicionesWhereT2,
                objCondiciones.orderBy
            );

            objCondiciones = this.buildCondicionesGetAllCumplimiento(
                fecCorte, 
                prmSaldoCeroSCV, 
                false
            );

            const [ datosTotalRegistros ] = await conReporteSCVRepository.getAllCountCumplimientoByCondiciones(
                cnx.cnxConsulta,
                objCondiciones.condicionesWhereT1,
                objCondiciones.condicionesWhereT2
            );

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllCumplimiento(
        fecCorte: string, 
        prmSaldoCeroSCV: string,
        esListado: boolean
    ) {
        let condicionesWhereT1 = '',
            condicionesWhereT2 = '',
            orderBy = '';
        
        if (prmSaldoCeroSCV === 'S') {
            condicionesWhereT1 = `WHERE fecha_corte = '${ fecCorte }'`;
            condicionesWhereT2 = `WHERE fec_corte = '${ fecCorte }'`;
        } else {
            condicionesWhereT1 = `WHERE fecha_corte = '${ fecCorte }' \nAND saldo <> 0`;
            condicionesWhereT2 = `WHERE fec_corte = '${ fecCorte }' \nAND saldo <> 0`;
        }

        if (esListado) {
            orderBy = 'ORDER BY codSuperEmpresa, nroCuentaLarga';
        } 

        return {
            condicionesWhereT1,
            condicionesWhereT2,
            orderBy
        };
    }

    async insert(cnx: CnxInterface, payload: ConReporteSCVCargaExcelInterface) {
        try {
            const conReporteSCVModel = payload as ConReporteSCVModel;

            const respIngresar = await new ConReporteSCVRepository().insert(cnx.cnxProceso, conReporteSCVModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('reporte scv'));
            
            return conReporteSCVModel.secDetalle;
        } catch (error) {
            throw error;
        }
    }

    procesarDatosContables(cnx: CnxInterface, objCondiciones: ConReporteSCVCondDatosContablesInterface) {
        return new ConReporteSCVRepository().procesarDatosContables(cnx.cnxProceso, objCondiciones);
    }
    
    procesarDatosContablesCasasValores(cnx: CnxInterface, objCondiciones: ConReporteSCVCondCasasValoresInterface) {
        return new ConReporteSCVRepository().procesarDatosContablesCasasValores(cnx.cnxProceso, objCondiciones);
    }

    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

    hardDelete(cnx: CnxInterface, codEmpresa: number) {
        return new ConReporteSCVRepository().hardDelete(cnx.cnxProceso, codEmpresa);
    }

}