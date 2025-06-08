import { EntityManager, UpdateResult } from 'typeorm';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { CajBankChequeraModel } from '../../../entities/cajBankChequeraModel';
import { BanChequeraClavesCtaBancInterface, BanChequeraClavesInterface } from '../../../interfaces/financiero/bancos/banChequera.interface';

export default class BanChequeraRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    getMaxCodChequera(
        cnx: EntityManager,
        codEmpresa: number,
        codMaestroBancos: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(caj_bank_chequera.cod_chequera) AS codChequera
            FROM
                caj_bank_chequera
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_maestro_bancos = ${ codMaestroBancos }
            `
        )
    }

    insert(cnx: EntityManager, objModelo: CajBankChequeraModel): Promise<CajBankChequeraModel> {
        return cnx.save(CajBankChequeraModel, objModelo)
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    updateByCods(
        cnx: EntityManager,
        objCondiciones: BanChequeraClavesInterface,
        objModelo: CajBankChequeraModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankChequeraModel,
            {
                codEmpresa          : objCondiciones.codEmpresa,
                codMaestroBancos    : objCondiciones.codMaestroBancos,
                codChequera         : objCondiciones.codChequera
            },
            objModelo
        );
    }

    updateByNroCuentaBancaria(
        cnx: EntityManager,
        objCondiciones: BanChequeraClavesCtaBancInterface,
        objModelo: CajBankChequeraModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankChequeraModel,
            {
                codEmpresa       : objCondiciones.codEmpresa,
                codMaestroBancos : objCondiciones.codMaestroBancos,
                codChequera      : objCondiciones.codChequera,
                nroCuentaBancaria: objCondiciones.nroCuentaBancaria
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}