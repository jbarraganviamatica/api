import { ConDetTransaccionModel } from '../../../entities/conDetTransaccionModel';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { 
    ConAsientoContableDetUpdateTxtDetalleInterface,
    ConAsientoContableDetCuentaCondInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';

export default class ConAsientoContableDetRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                con_det_transaccion.sec_det_transaccion AS secDetTransaccion,
                con_det_transaccion.cod_cuenta AS codCuenta,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                con_det_transaccion.val_moneda_local_debito AS valMonedaLocalDebito,
                con_det_transaccion.val_moneda_local_credito AS valMonedaLocalCredito,
                con_det_transaccion.txt_detalle AS txtDetalle,
                con_det_transaccion.cod_centro_costo AS codCentroCosto,
                con_centro_costo.descripcion AS nomCentroCosto,
                con_det_transaccion.est_deducible AS estDeducible
            FROM 
                con_det_transaccion
            INNER JOIN con_plan_cuenta ON con_det_transaccion.cod_empresa = con_plan_cuenta.cod_empresa 
                AND con_det_transaccion.cod_cuenta = con_plan_cuenta.cod_cuenta
            LEFT JOIN con_centro_costo ON con_det_transaccion.cod_empresa = con_centro_costo.cod_empresa
                AND con_det_transaccion.cod_centro_costo = con_centro_costo.cod_centro_costo
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(sec_det_transaccion) AS cantidad
            FROM 
                con_det_transaccion
            ${ condiciones }
            `
        );
    }

    getAllByCodCuenta(cnx: EntityManager, codEmpresa: number, codCuenta: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                con_det_transaccion.sec_det_transaccion AS secDetTransaccion
            FROM
                con_det_transaccion
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_cuenta = ${codCuenta}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

    updateTxtDetalle(
        cnx: EntityManager, 
        objCond: ConAsientoContableDetUpdateTxtDetalleInterface, 
        objModelo: ConDetTransaccionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConDetTransaccionModel,
            {
                codEmpresa: objCond.codEmpresa,
                codCabTransaccion : objCond.codCabTransaccion,
                txtDetalle: objCond.txtDetalleAnt
            },
            objModelo
        );
    }

    updateCodCuenta(
        cnx: EntityManager, 
        objCond: ConAsientoContableDetCuentaCondInterface, 
        objModelo: ConDetTransaccionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConDetTransaccionModel,
            {
                codEmpresa: objCond.codEmpresa,
                codCabTransaccion : objCond.codCabTransaccion,
                codCuenta: objCond.codCuenta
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