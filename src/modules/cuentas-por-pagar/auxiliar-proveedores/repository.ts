import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxpAuxiliarProveedoresGetAllInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAuxiliarProveedores.interface';

export default class CxpAuxiliarProveedoresRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllAuxiliarProveedor(cnx: EntityManager, condiciones: CxpAuxiliarProveedoresGetAllInterface): Promise<any[]> {
        return cnx.query(
            `CALL SP_AUXILIAR_PROVEEDORES_GENERAL_V3(
                ${condiciones.codEmpresa},
                ${condiciones.codProveedor},
                '${condiciones.fecDesde}',
                '${condiciones.fecHasta}',
                '${condiciones.porFecha}',
                '${condiciones.orderBy}',
                '${condiciones.order}',
                ${condiciones.limit},
                ${condiciones.offset}
            )`
        );
    }

    getSaldoMovimientos(cnx: EntityManager, condiciones: CxpAuxiliarProveedoresGetAllInterface): Promise<any[]>{
        return cnx.query(
            `CALL SALDOS_MOVIMIENTOS_ESTADO_ACTUAL_V3(
                ${condiciones.codEmpresa},
                ${condiciones.codProveedor},
                '${condiciones.fecDesde}',
                '${condiciones.fecHasta}',
                '${condiciones.porFecha}'
            )
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }

}