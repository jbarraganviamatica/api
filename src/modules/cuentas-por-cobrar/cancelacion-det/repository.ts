import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxcDetCancelacionModel } from '../../../entities/cxcDetCancelacionModel';
import { CxcCancelacionDetCondicionInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionDet.interface';

export default class CxcCancelacionDetRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    insert(cnx: EntityManager, objModelo: CxcDetCancelacionModel): Promise<CxcDetCancelacionModel> {
        return cnx.save(CxcDetCancelacionModel, objModelo);
    }
    
    updateTarjetaCredito(
        cnx: EntityManager, 
        codEmpresa: number, 
        objCondicion: CxcCancelacionDetCondicionInterface,
        objModelo: CxcDetCancelacionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxcDetCancelacionModel,
            {
                codEmpresa,
                codCabCancelacion: objCondicion.codCabCancelacion,
                codDetCancelacion: objCondicion.codDetCancelacion
            },
            objModelo
        );
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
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