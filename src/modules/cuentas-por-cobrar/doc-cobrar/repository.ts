import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxcDocCobrarModel } from '../../../entities/cxcDocCobrarModel';

export default class CxcDocCobrarRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getByCodDocCobrar(
        cnx: EntityManager,
        codEmpresa: number,
        codDocCobrar: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cod_cab_factura, CHAR) AS codCabFactura,
                abono,
                saldo,
                cod_tipo_mov AS codTipoMov,
                cod_opcion AS codOpcion,
                observacion
            FROM 
                cxc_doc_cobrar
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_doc_cobrar = '${ codDocCobrar }'
            `
        );
    }

    getByCodCabTransaccion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabTransaccion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cod_doc_cobrar, CHAR) AS codDocCobrar
            FROM 
                cxc_doc_cobrar
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_cab_transaccion = '${ codCabTransaccion }'
            `
        );
    }

    getByCodCabFactura(
        cnx: EntityManager,
        codEmpresa: number,
        codCabFactura: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cod_doc_cobrar, CHAR) AS codDocCobrar
            FROM 
                cxc_doc_cobrar
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_cab_factura = '${ codCabFactura }'  
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxcDocCobrarModel): Promise<CxcDocCobrarModel> {
        return cnx.save(CxcDocCobrarModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codDocCobrar: string, 
        objModelo: CxcDocCobrarModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxcDocCobrarModel,
            {
                codEmpresa,
                codDocCobrar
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