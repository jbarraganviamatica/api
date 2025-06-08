import { EntityManager, UpdateResult } from 'typeorm';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { ConEstCuentasClavesInterface, ConEstCuentasContablesGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstCuentasContables.interface';

export default class EstCuentasContablesRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllEstCuentasContables(cnx: EntityManager, condiciones: ConEstCuentasContablesGetAllInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_ESTADO_CUENTAS_CONTABLES_GENERAL_V3(
                ${condiciones.codEmpresa},
                '${condiciones.estadoMayorizacion}',
                '${condiciones.desde}',
                '${condiciones.hasta}',
                '${condiciones.ctaDesde}',
                '${condiciones.ctaHasta}',
                ${condiciones.codUsuario},
                '${condiciones.flagAnulados}' 
            )
            `
        )
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    updateBySaldo(
        cnx: EntityManager,
        objCondiciones: ConEstCuentasClavesInterface,
        saldoMov: number
    ): Promise<any[]> {
        return cnx.query(
            `
            UPDATE con_estado_cuenta_contable_gen_temp SET saldo_mov = ${saldoMov} 
            WHERE cod_empresa = ${objCondiciones.codEmpresa}
            AND cod_usuario = ${objCondiciones.codUsuario}
            AND sec_det_transaccion = ${objCondiciones.secDetTransaccion}
            `
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
}