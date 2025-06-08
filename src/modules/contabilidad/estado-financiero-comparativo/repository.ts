import { EntityManager, UpdateResult } from 'typeorm';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { ConEstFinComparativosGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstFinComparativos.interface';

export default class EstFinComparativoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllEstFinComparativo(cnx: EntityManager, condiciones: ConEstFinComparativosGetAllInterface): Promise<any[]> {
        return cnx.query(
            `CALL SP_EST_FINANCIEROS_COMPARATIVOS_V3(
                '${condiciones.log}',
                ${condiciones.codEmpresa},
                ${condiciones.periodoDesde},
                ${condiciones.periodoHasta},
                ${condiciones.mesDesde},
                ${condiciones.mesHasta},
                '${condiciones.estFinanciero}',
                '${condiciones.estMovimiento}',
                '${condiciones.paramUsuario}',
                '${condiciones.paramBalance}',
                '${condiciones.paramChkMostrarCierre}',
                '${condiciones.chkAcumulado}',
                ${condiciones.codSucursal},
                ${condiciones.numNivel},
                '${condiciones.tipoBalance}'
            )`
        )
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}