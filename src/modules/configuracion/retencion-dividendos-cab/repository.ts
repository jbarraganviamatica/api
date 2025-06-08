import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConfFraccionRetDividendosCabModel } from '../../../entities/confFraccionRetDividendosCabModel';

export default class ConfRetencionDividendosCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_fraccion_ret_dividendo as codigo,
                anio
            FROM
                conf_fraccion_ret_dividendos_cab   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_fraccion_ret_dividendo) AS cantidad
            FROM 
            conf_fraccion_ret_dividendos_cab   
            ${ condiciones }
            `
        );
    }

    getByCodAnio(
        cnx: EntityManager,
        codEmpresa: number,
        anio: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_fraccion_ret_dividendo as codigo,
                anio
            FROM
                conf_fraccion_ret_dividendos_cab 
            WHERE
                cod_empresa = ${ codEmpresa }
                AND	anio = ${ anio }
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: ConfFraccionRetDividendosCabModel): Promise<ConfFraccionRetDividendosCabModel> {
        return cnx.save(ConfFraccionRetDividendosCabModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codFraccionRetDividendo: number, 
        objModelo: ConfFraccionRetDividendosCabModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConfFraccionRetDividendosCabModel,
            {
                codEmpresa,
                codFraccionRetDividendo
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