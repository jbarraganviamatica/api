import { COD_TABLA_TIPO_LETRA_REPORTES } from '../../../globals/configuracion/environment';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConfReporteReimpChequeModel } from '../../../entities/confReporteReimpChequeModel';

export default class ConfReimpresionChequeRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                conf_reporte.cod_config_reporte AS codigo,
                seg_banco.nom_banco AS banco,
                conf_reporte.nro_cuenta_bancaria AS cuentaBancaria,
                date_format(conf_reporte.fec_ingreso, '%Y-%m-%d') AS fechaCreacion,
                IF(conf_reporte.estado = 'A', 'ACTIVO', 'INACTIVO') AS estado
            FROM
                conf_reporte_reimp_cheque conf_reporte
            INNER JOIN seg_banco ON conf_reporte.cod_empresa = seg_banco.cod_empresa
                AND conf_reporte.cod_banco = seg_banco.cod_banco
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(conf_reporte.cod_config_reporte) AS cantidad
            FROM
                conf_reporte_reimp_cheque conf_reporte
            INNER JOIN seg_banco ON conf_reporte.cod_empresa = seg_banco.cod_empresa
                AND conf_reporte.cod_banco = seg_banco.cod_banco
            ${ condiciones }
            `
        );
    }

    getByCodConfigReporte(
        cnx: EntityManager,
        codEmpresa: number,
        codConfigReporte: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                conf_cheque.cod_config_reporte AS codConfigReporte,
                conf_cheque.cod_banco AS codBanco,
                seg_banco.nom_banco as nomBanco,
                conf_cheque.nro_cuenta_bancaria AS nroCuentaBancaria,
                conf_cheque.cod_font_1 AS codFont1,
                conf_cheque.font_size_nom_beneficiario AS fontSize,
                conf_cheque.estado,
                conf_cheque.width_doc AS widthDoc,
                conf_cheque.height_doc AS heightDoc,
                conf_cheque.coordenada_x_y_nom_beneficiario AS coordenadaXYNomBeneficiario,
                conf_cheque.coordenada_x_y_valor_movimiento AS coordenadaXYValorMovimiento,
                conf_cheque.coordenada_x_y_valor_texto AS coordenadaXYValorTexto,
                conf_cheque.coordenada_x_y_fec_movimiento AS coordenadaXYFecMovimiento
            FROM
                conf_reporte_reimp_cheque conf_cheque
            left join seg_banco on seg_banco.cod_empresa = conf_cheque.cod_empresa
            	and seg_banco.cod_banco = conf_cheque.cod_banco
            WHERE
                conf_cheque.cod_empresa = ${ codEmpresa }
            AND conf_cheque.cod_config_reporte = ${ codConfigReporte }
            `
        );
    }

    getByCodBanco(
        cnx: EntityManager,
        codEmpresa: number,
        codBanco: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                conf_rep.width_doc AS widthDoc,
                conf_rep.height_doc AS heightDoc,
                tablas_varias.descripcion AS font1,
                conf_rep.font_size_nom_beneficiario AS fontSizeNomBeneficiario,
                conf_rep.font_size_valor_movimiento AS fontSizeValorMovimiento,
                conf_rep.font_size_valor_texto AS fontSizeValorTexto,
                conf_rep.font_size_fec_movimiento AS fontSizeFecMovimiento,
                conf_rep.coordenada_x_y_nom_beneficiario AS coordXYNomBeneficiario,
                conf_rep.coordenada_x_y_valor_movimiento AS coordXYValorMovimiento,
                conf_rep.coordenada_x_y_valor_texto AS coordXYValorTexto,
                conf_rep.coordenada_x_y_fec_movimiento AS coordXYFecMovimiento
            FROM
                conf_reporte_reimp_cheque conf_rep
            INNER JOIN tablas_varias ON conf_rep.cod_font_1 = tablas_varias.cod_tipo 
            WHERE
                conf_rep.cod_empresa = ${ codEmpresa }
            AND conf_rep.cod_banco = ${ codBanco }    
            AND tablas_varias.cod_tabla = ${ COD_TABLA_TIPO_LETRA_REPORTES }
            AND tablas_varias.estado = 'A'
            `
        )
    }
    
    insert(cnx: EntityManager, objModelo: ConfReporteReimpChequeModel): Promise<ConfReporteReimpChequeModel> {
        return cnx.save(ConfReporteReimpChequeModel, objModelo)
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codConfigReporte: number, 
        objModelo: ConfReporteReimpChequeModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConfReporteReimpChequeModel,
            {
                codEmpresa,
                codConfigReporte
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