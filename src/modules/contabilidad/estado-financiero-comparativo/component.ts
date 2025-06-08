import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConEstFinComparativosGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstFinComparativos.interface';
import EstFinComparativoRepository from './repository';

export default class EstFinComparativoComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async getAllEstFinComparativo(cnx: CnxInterface, condiciones: ConEstFinComparativosGetAllInterface) {
        condiciones.log = (condiciones.codEmpresa)+'_'+(condiciones.paramUsuario)+'_'+(condiciones.estFinanciero);

        return await new EstFinComparativoRepository().getAllEstFinComparativo(cnx.cnxProceso, condiciones);
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error('Method not implemented.');
    }
    
}