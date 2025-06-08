import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConCabPlantillaModel } from '../../../entities/conCabPlantillaModel';

export default class ConPlantillaAsientoCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                con_cab_plantilla.cod_cab_plantilla AS codigo,
                con_cab_plantilla.nom_plantilla AS nombre,
                con_tipo_movimiento.nom_tipo_mov AS tipo,
                con_cab_plantilla.descripcion_plantilla AS descripcion
            FROM
                con_cab_plantilla
            INNER JOIN con_tipo_movimiento ON con_cab_plantilla.cod_empresa = con_tipo_movimiento.cod_empresa
                AND con_cab_plantilla.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(con_cab_plantilla.cod_cab_plantilla) AS cantidad
            FROM
                con_cab_plantilla
            INNER JOIN con_tipo_movimiento ON con_cab_plantilla.cod_empresa = con_tipo_movimiento.cod_empresa
                AND con_cab_plantilla.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov
            ${ condiciones }
            `
        );
    }

    getAllSinPaginacion(
        cnx: EntityManager,
        condiciones: string,        
    ): Promise<ConCabPlantillaModel[]> {
        return cnx.query(
            `
            SELECT
                con_cab_plantilla.cod_cab_plantilla AS codigo,
                con_cab_plantilla.nom_plantilla AS nombre,
                con_tipo_movimiento.nom_tipo_mov AS tipo,
                con_cab_plantilla.descripcion_plantilla AS descripcion
            FROM
                con_cab_plantilla
            INNER JOIN con_tipo_movimiento ON con_cab_plantilla.cod_empresa = con_tipo_movimiento.cod_empresa
                AND con_cab_plantilla.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov
            ${ condiciones } 
            `
        );
    }

    getByCodPlantilla(
        cnx: EntityManager,
        codEmpresa: number,
        codCabPlantilla: number,
    ): Promise<any[]>{
        return cnx.query(
            `
            SELECT
                con_cab_plantilla.est_plantilla AS estado,
                con_cab_plantilla.cod_cab_plantilla AS codPlantilla,
                con_cab_plantilla.nom_plantilla AS nomPlantilla,
                con_cab_plantilla.descripcion_plantilla AS descripcionPlantilla,
                con_cab_plantilla.cod_tipo_mov AS codTipoMov, 
                con_tipo_movimiento.nom_tipo_mov AS nomTipoMov,
                con_cab_plantilla.glosa AS descripcionAsiento,
                con_cab_plantilla.cod_moneda AS codMoneda,
                seg_moneda.nom_moneda AS nomMoneda,
                con_cab_plantilla.cod_sucursal AS codSucursal,
                seg_sucursal.nom_sucursal AS nomSucursal,
                DATE_FORMAT(con_cab_plantilla.fec_ingreso, '%Y-%m-%d') AS fecIngreso
            FROM
                con_cab_plantilla
            INNER JOIN con_tipo_movimiento ON con_cab_plantilla.cod_empresa = con_tipo_movimiento.cod_empresa
                AND con_cab_plantilla.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov
            INNER JOIN seg_moneda ON con_cab_plantilla.cod_moneda = seg_moneda.cod_moneda
            INNER JOIN seg_sucursal ON con_cab_plantilla.cod_empresa = seg_sucursal.cod_empresa
                AND con_cab_plantilla.cod_sucursal = seg_sucursal.cod_sucursal
            WHERE
                con_cab_plantilla.cod_empresa = ${codEmpresa} AND con_cab_plantilla.cod_cab_plantilla = ${codCabPlantilla}
            `
        );
    }

    getComboPlantilla(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_cab_plantilla AS codigo,
                descripcion_plantilla AS descripcion
            FROM
                con_cab_plantilla
            WHERE
                cod_empresa = ${ codEmpresa }
            AND est_plantilla = 'A'
            ORDER BY descripcion
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConCabPlantillaModel): Promise<ConCabPlantillaModel> {
        return cnx.save(ConCabPlantillaModel, objModelo)
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codCabPlantilla: number,
        objModelo: ConCabPlantillaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConCabPlantillaModel,
            {
                codEmpresa,
                codCabPlantilla
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}