import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { DeleteResult, EntityManager, UpdateResult } from 'typeorm';
import { ConDetPlantillaModel } from '../../../entities/conDetPlantillaModel';
import { ConAsientoPlantillaDetClavesInterface } from '../../../interfaces/financiero/contabilidad/conAsientoPlantillaDet.interface';

export default class ConAsientoPlantillaDetRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                con_det_plantilla.sec_det_plantilla AS secDetPlantilla,
                con_det_plantilla.cod_cuenta AS codCuenta,
                con_plan_cuenta.nro_cuenta_larga AS nroCtaLarga,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                con_det_plantilla.val_moneda_local_debito AS debito,
                con_det_plantilla.val_moneda_local_credito AS credito,
                con_det_plantilla.cod_centro_costo AS centroCosto,
                con_det_plantilla.txt_detalle AS detalle
            FROM 
                con_det_plantilla
            INNER JOIN con_plan_cuenta ON con_det_plantilla.cod_empresa = con_plan_cuenta.cod_empresa
                AND con_det_plantilla.cod_cuenta = con_plan_cuenta.cod_cuenta
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(sec_det_plantilla) AS cantidad
            FROM 
                con_det_plantilla
            INNER JOIN con_plan_cuenta ON con_det_plantilla.cod_empresa = con_plan_cuenta.cod_empresa
                AND con_det_plantilla.cod_cuenta = con_plan_cuenta.cod_cuenta
            ${ condiciones }
            `
        );
    }

    getMaxCodByCodCabPlantilla(
        cnx: EntityManager,
        codEmpresa: number,
        codCabPlantilla: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(sec_det_plantilla) AS secDetPlantilla
            FROM
                con_det_plantilla
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_cab_plantilla = ${codCabPlantilla}
            `
        )
    }
    
    insert(cnx: EntityManager, objModelo: ConDetPlantillaModel): Promise<ConDetPlantillaModel> {
        return cnx.save(ConDetPlantillaModel, objModelo)
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    updateByCods(
        cnx: EntityManager,
        objCondiciones: ConAsientoPlantillaDetClavesInterface,
        objModelo: ConDetPlantillaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConDetPlantillaModel,
            {
                codEmpresa      : objCondiciones.codEmpresa,
                codCabPlantilla : objCondiciones.codCabPlantilla,
                secDetPlantilla : objCondiciones.secDetPlantilla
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

    hardDelete(
        cnx: EntityManager,
        objCondiciones: ConAsientoPlantillaDetClavesInterface
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(ConDetPlantillaModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa: objCondiciones.codEmpresa})
            .andWhere('codCabPlantilla = :codCabPlantilla', { codCabPlantilla: objCondiciones.codCabPlantilla})
            .andWhere('secDetPlantilla = :secDetPlantilla', { secDetPlantilla: objCondiciones.secDetPlantilla})
            .execute();
    }
}