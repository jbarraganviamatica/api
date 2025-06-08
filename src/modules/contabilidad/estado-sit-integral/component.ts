import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConTipoBalanceEnum } from '../../../enum/conTipoBalanceEnum';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConEstadoSitIntegralGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoSitIntegral.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import ConEstadoSitIntegralRepository from './repository';

export default class ConEstadoSitIntegralComponent implements ComponentInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConEstadoSitIntegralGetAllInterface) {
        try {
            const { txtParametro: prmNomStored } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                condiciones.codEmpresa,
                'stored_balance_preliminar'
            );

            const { estDeducible, nivel , paramBalance} = condiciones;

            condiciones.estDeducible = estDeducible === '' ? '9999' : estDeducible;
            condiciones.nivel = nivel === '' ? '9999' : nivel;

            condiciones.tipoBalance  = ConTipoBalanceEnum.EstadoSitIntegral;
            condiciones.paramBalance = paramBalance === '' ? 'CMOV' : paramBalance;
            condiciones.log          = 'EST-SIT-INTEGRAL';

            const [ registros ] = await new ConEstadoSitIntegralRepository().getAllByCondiciones(
                cnx.cnxProceso, 
                prmNomStored,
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