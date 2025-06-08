import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class ConEstEvoPatrimonioRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                ceep.cod_cuenta_evo as codCuentaEvo,
                cpcn.nro_cuenta_larga_niff as cuenta,
                cpcn.nom_cuenta_niff as nombre,
                ceep.saldo as saldo,
                cnb.nota_balance
            FROM 
                con_est_evo_patrimonio ceep
            LEFT JOIN con_plan_cuenta_niff cpcn ON ceep.cod_empresa = cpcn.cod_empresa
                AND cpcn.cod_cuenta_niff = ceep.cod_cuenta_evo
            LEFT JOIN con_notas_balances cnb ON cnb.cod_empresa = cpcn.cod_empresa
                AND cnb.nro_cuenta_larga = cpcn.nro_cuenta_larga_niff
                AND cnb.fec_hasta_balance = ceep.fecha_corte
            ${condiciones} 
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