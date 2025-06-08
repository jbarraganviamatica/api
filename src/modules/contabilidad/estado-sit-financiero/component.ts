import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConEstadoSitFinancieroGetAllInterface } from "../../../interfaces/financiero/contabilidad/conEstadoSitFinanciero.interface";
import { ConTipoBalanceEnum } from '../../../enum/conTipoBalanceEnum';
import ConEstadoSitFinancieroRepository from './repository';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class ConEstadoSitFinancieroComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConEstadoSitFinancieroGetAllInterface) {
        try {
            const { txtParametro: prmNomStored } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                condiciones.codEmpresa,
                'stored_balance_preliminar'
            );

            const { nivel, paramBalance } = condiciones;
            
            condiciones.nivel = nivel === '' ? '9999' : nivel;

            condiciones.tipoBalance  = ConTipoBalanceEnum.EstadoSitFinanciero;
            condiciones.paramBalance = paramBalance === '' ? 'CMOV' : paramBalance;
            condiciones.log          = 'EST-SIT-FINANCIERO';

            const [ registros ] = await new ConEstadoSitFinancieroRepository().getAllByCondiciones(
                cnx.cnxProceso, 
                'SP_CON_BALANCE_V3',
                condiciones
            );
        
            return {
                registros
            };
        } catch (error) {
            throw error;
        }
    }    
    
    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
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

}