import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxcCuotaMovimientosModel } from '../../../entities/cxcCuotaMovimientosModel';
import { CxcCuotaMovimientoClavesInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCuotaMovimiento.interface';

export default class CxcCuotaMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    insert(cnx: EntityManager, objModelo: CxcCuotaMovimientosModel): Promise<CxcCuotaMovimientosModel> {
        return cnx.save(CxcCuotaMovimientosModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codDocCobrar: string, 
        objModelo: CxcCuotaMovimientosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxcCuotaMovimientosModel,
            {
                codEmpresa,
                codDocCobrar
            },
            objModelo
        );
    }

    updateNotaCredito(
        cnx: EntityManager,
        condiciones: CxcCuotaMovimientoClavesInterface,
        objModelo: CxcCuotaMovimientosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxcCuotaMovimientosModel,
            {
                codEmpresa  : condiciones.codEmpresa,
                codDocCobrar: condiciones.codDocCobrar,
                secCuota    : condiciones.secCuota
            },
            objModelo
        );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error('Method not implemented.');
    }

}