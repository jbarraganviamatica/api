import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConBalanceComprobSumSaldosGetAllInterface } from '../../../interfaces/financiero/contabilidad/conBalanceComprobSumSaldos.interface';
import ConBalanceComprobSumSaldosRepository from './repository';

export default class ConBalanceComprobSumSaldosComponent implements ComponentInterface {
 
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConBalanceComprobSumSaldosGetAllInterface) {
        try {
            const {
                codSucursal,
                codCentroCosto,
                nivel
            } = condiciones;
            
            condiciones.codSucursal    = (codSucursal === 'null') ? 0 : codSucursal;
            condiciones.codCentroCosto = (codCentroCosto === 'null') ? 0 : codCentroCosto;
            condiciones.nivel          = (nivel === 'null') ? 0 : nivel;
            
            condiciones.codUsuario = global.usuarioSistema.codUsuario;
            
            const [ registros ] = await new ConBalanceComprobSumSaldosRepository().getAllByCondiciones(cnx.cnxProceso, condiciones);
            
            return {
                registros
            }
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