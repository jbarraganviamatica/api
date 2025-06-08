import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { 
    EntityManager, 
    UpdateResult, 
    DeleteResult 
} from 'typeorm';
import { ConReporteSCVCondDatosContablesInterface, ConReporteSCVCondCasasValoresInterface } from '../../../interfaces/financiero/contabilidad/conReporteSCV.interface';
import { ConReporteSCVModel } from '../../../entities/conReporteSCVModel';

export default class ConReporteSCVRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByFecCorte(cnx: EntityManager, fecCorte: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_empresa AS codEmpresa,
                sec_detalle AS secDetalle,
                DATE_FORMAT(fec_corte, '%Y-%m-%d') AS fecCorte,
                nro_cuenta_larga AS nroCuentaLarga,
                saldo,
                estado
            FROM
                con_reportescv
            WHERE
                fec_corte = '${ fecCorte }'
            `
        );
    }

    getAllCountByFecCorte(cnx: EntityManager, fecCorte: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(sec_detalle) AS cantidad
            FROM
                con_reportescv
            WHERE
                fec_corte = '${ fecCorte }'
            `
        );
    }

    getAllCumplimientoByCondiciones(
        cnx: EntityManager, 
        condicionesWhereT1: string,
        condicionesWhereT2: string,
        orderBy: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                fecha_corte AS fecCorte,
                cod_super_empresa AS codSuperEmpresa,
                nro_cuenta_larga AS nroCuentaLarga,
                saldo,
                notas
            FROM 
                fid_cumplimiento_saldos
            ${ condicionesWhereT1 }
            UNION
            SELECT 
                fec_corte AS fecCorte,
                cod_negocio AS codSuperEmpresa,
                num_cuenta_larga AS nroCuentaLarga,
                saldo,
                '' AS notas
            FROM 
                fid_cumplimiento_saldo_excel 
            ${ condicionesWhereT2 }
            ${ orderBy }
            `
        );
    }

    getAllCountCumplimientoByCondiciones(
        cnx: EntityManager, 
        condicionesWhereT1: string,
        condicionesWhereT2: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM
                (SELECT 
                    nro_cuenta_larga AS nroCuentaLarga
                FROM 
                    fid_cumplimiento_saldos
                ${ condicionesWhereT1 }
                UNION
                SELECT 
                    num_cuenta_larga AS nroCuentaLarga
                FROM 
                    fid_cumplimiento_saldo_excel 
                ${ condicionesWhereT2 }) AS registros
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConReporteSCVModel): Promise<ConReporteSCVModel> {
        return cnx.save(ConReporteSCVModel, objModelo);
    }

    procesarDatosContables(cnx: EntityManager, objCondiciones: ConReporteSCVCondDatosContablesInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_ACUMULACION_SALDOS_TXT_V3(
                ${ objCondiciones.codEmpresa },
                '${ objCondiciones.fecCorte }',
                ${ objCondiciones.codUsuario },
                '${ objCondiciones.fecActual }'
            );  
            `
        );
    }

    procesarDatosContablesCasasValores(cnx: EntityManager, objCondiciones: ConReporteSCVCondCasasValoresInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_ACUMULACION_SALDOS_CASA_VALORES_TXT_V3(
                ${ objCondiciones.codEmpresa },
                '${ objCondiciones.fecCorte }',
                0,
                ${ objCondiciones.codUsuario },
                '${ objCondiciones.fecActual }',
                ${ objCondiciones.codMercadoValores }
            );  
            `
        );
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(cnx: EntityManager, codEmpresa: number): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(ConReporteSCVModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .execute();
    }

}