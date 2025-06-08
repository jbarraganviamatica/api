import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConCentroCostoModel } from '../../../entities/conCentroCostoModel';

export default class ConCentroCostoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_centro_costo AS codCentroCosto,
                abr_centro_costo AS abrCentroCosto,
                descripcion,
                (CASE
                    WHEN estado = 'A' THEN 'Activo'
                    WHEN estado = 'I' THEN 'Inactivo'
                END) AS estado   
            FROM
                con_centro_costo   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_centro_costo) AS cantidad
            FROM 
                con_centro_costo     
            ${ condiciones }
            `
        );
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_centro_costo AS codCentroCosto,
                descripcion
            FROM
                con_centro_costo
            WHERE
                cod_empresa = ${ codEmpresa }
            AND estado = 'A'
            ORDER BY descripcion            
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<ConCentroCostoModel[]> {
        return cnx.query(
            `
            SELECT
                con_centro_costo.cod_centro_costo AS codigo,
                con_centro_costo.descripcion AS descripcion,
                CONCAT(con_centro_costo.cod_centro_costo, ' ', con_centro_costo.descripcion) AS centroCosto
            FROM
                con_centro_costo
            WHERE
                con_centro_costo.cod_empresa = ${ codEmpresa }
                AND (con_centro_costo.cod_centro_costo LIKE '%${ campoBusqueda }%' 
                    OR con_centro_costo.descripcion LIKE '%${ campoBusqueda }%')
            `
        );
    }

    getByCodCentroCosto(
        cnx: EntityManager,
        codEmpresa: number,
        codCentroCosto: number
    ): Promise<ConCentroCostoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_centro_costo AS codCentroCosto,
                abr_centro_costo AS abrCentroCosto,
                descripcion,
                (CASE
                    WHEN estado = 'A' THEN 'Activo'
                    WHEN estado = 'I' THEN 'Inactivo'
                END) AS estado  
            FROM 
            con_centro_costo
            WHERE
                cod_empresa = ${ codEmpresa }
            AND	cod_centro_costo = ${ codCentroCosto }
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: ConCentroCostoModel): Promise<ConCentroCostoModel> {
        return cnx.save(ConCentroCostoModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCentroCosto: number, 
        objModelo: ConCentroCostoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConCentroCostoModel,
            {
                codEmpresa,
                codCentroCosto,
            },
            objModelo
        );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCentroCosto: number,  
        objModelo: ConCentroCostoModel
    ): Promise<any> {
        return cnx.update(
            ConCentroCostoModel,
            {
                codEmpresa,
                codCentroCosto,
            },
            objModelo
        );
    }
    
}