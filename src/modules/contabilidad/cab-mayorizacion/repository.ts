import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConCabMayorizacionObjCondInterface } from '../../../interfaces/financiero/contabilidad/conCabMayorizacion.interface';

export default class ConCabMayorizacionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    mayorizacion(
        cnx: EntityManager,
        objCondiciones: ConCabMayorizacionObjCondInterface
    ): Promise <any[]> {
        return cnx.query(
            `
                CALL SP_MAYORIZACION_CUENTAS_NUEVO_V3(
                    ${objCondiciones.codEmpresa},
                    ${global.usuarioSistema.codUsuario},
                    '${objCondiciones.fecDesde}',
                    '${objCondiciones.fecHasta}',
                    '${objCondiciones.anio}',
                    '${objCondiciones.mes}',
                );
            `
        );
    }

    desMayorizacion(
        cnx: EntityManager,
        objCondiciones: ConCabMayorizacionObjCondInterface
    ): Promise <any[]> {
        return cnx.query(
            `
                CALL SP_DESMAYORIZACION_CUENTAS_NUEVO_V3(
                    ${objCondiciones.codEmpresa},
                    ${global.usuarioSistema.codUsuario},
                    '${objCondiciones.fecDesde}',
                    '${objCondiciones.fecHasta}',
                    '${objCondiciones.anio}',
                    '${objCondiciones.mes}',
                );
            `
        );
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