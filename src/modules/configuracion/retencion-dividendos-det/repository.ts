import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { DeleteResult, EntityManager, UpdateResult } from 'typeorm';
import { ConfFraccionRetDividendosDetModel } from '../../../entities/ConfFraccionRetDividendosDetModel';
import { ConfDetRetencionDividendosClavesInterface } from '../../../interfaces/configuracion/confRetencionDividendosDet.interface';

export default class ConfRetencionDividendosDetRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllByCodFraccionRetDividendo(
        cnx: EntityManager,
        codEmpresa: number,
        codFraccionRetDividendo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_det_fraccion_ret_dividendo as codDetFraccionRetDividendo,
                valor_desde as valorDesde,
                valor_hasta as valorHasta,
                imp_frac_basico as impFracBasico,
                imp_frac_excedente as impFracExcedente
            FROM
                conf_fraccion_ret_dividendos_det  
            WHERE
            cod_empresa = ${codEmpresa}
            and cod_fraccion_ret_dividendo = ${codFraccionRetDividendo}
            `
        );
    }

    getMaxCodDetFraccionRetDividendoByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codFraccionRetDividendo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                IFNULL(MAX(cod_det_fraccion_ret_dividendo),0) AS codDetFraccionRetDividendo
            FROM
                conf_fraccion_ret_dividendos_det
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_fraccion_ret_dividendo = ${ codFraccionRetDividendo }
            `
        )
    }
    
    insert(cnx: EntityManager, objModelo: ConfFraccionRetDividendosDetModel): Promise<ConfFraccionRetDividendosDetModel> {
        return cnx.save(ConfFraccionRetDividendosDetModel, objModelo);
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
        objCondiciones: ConfDetRetencionDividendosClavesInterface,
        objModelo: ConfFraccionRetDividendosDetModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConfFraccionRetDividendosDetModel,
            {
                codEmpresa                : objCondiciones.codEmpresa,
                codFraccionRetDividendo   : objCondiciones.codFraccionRetDividendo,
                codDetFraccionRetDividendo: objCondiciones.codDetFraccionRetDividendo
            },
            objModelo
        );
    }

    hardDelete(
        cnx: EntityManager,
        objCondiciones: ConfDetRetencionDividendosClavesInterface,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(ConfFraccionRetDividendosDetModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa: objCondiciones.codEmpresa })
            .andWhere('codFraccionRetDividendo = :codFraccionRetDividendo', { codFraccionRetDividendo: objCondiciones.codFraccionRetDividendo })
            .andWhere('codDetFraccionRetDividendo = :codDetFraccionRetDividendo', { codDetFraccionRetDividendo: objCondiciones.codDetFraccionRetDividendo })
            .execute();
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