import { 
    COD_TIPO_PERSONA_CLIENTE, 
    COD_TIPO_PERSONA_EMPLEADO, 
    COD_TIPO_PERSONA_PROVEEDOR 
} from '../../../globals/configuracion/environment';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class BanReimpresionChequeRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                mov_banco.cod_mov_bancos AS codMovBanco, 
                mov_banco.nro_actual AS nroCheque,
                DATE_FORMAT(mov_banco.fec_movimiento, '%Y-%m-%d') AS fecha,
                CONCAT('Guayaquil  ' , DATE_FORMAT(mov_banco.fec_movimiento, '%Y/%M/%d')) AS fechaReporte,    
                mov_banco.cod_banco AS codBanco,
                banco.nom_banco AS banco,
                mov_banco.valor_movimiento AS valor,
                FORMAT(mov_banco.valor_movimiento, 2) AS valorReporte,
                F_CONVERTIR_NUMERO_A_TEXTO(mov_banco.valor_movimiento) AS valorTexto,
                CONVERT(mov_banco.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                mov_banco.tipo_beneficiario AS tipoBeneficiario,
                IF(persona_cliente.razon_social IS NOT NULL AND persona_cliente.razon_social <> '', 
                    persona_cliente.razon_social,
                    CONCAT(persona_cliente.nombres, ' ', persona_cliente.apellidos)) AS nomCliente,
                IF(persona_proveedor.razon_social IS NOT NULL AND persona_proveedor.razon_social <> '', 
                    persona_proveedor.razon_social,
                    CONCAT(persona_proveedor.nombres, ' ', persona_proveedor.apellidos)) AS nomProveedor,
                IF(persona_empleado.razon_social IS NOT NULL AND persona_empleado.razon_social <> '', 
                    persona_empleado.razon_social,
                    CONCAT(persona_empleado.nombres, ' ', persona_empleado.apellidos)) AS nomEmpleado,	
                IF(persona_cliente.razon_social IS NOT NULL AND persona_cliente.razon_social <> '', 
                    persona_cliente.razon_social,
                    CONCAT(persona_cliente.apellidos, ' ', persona_cliente.nombres)) AS nomClienteReporte,
                IF(persona_proveedor.razon_social IS NOT NULL AND persona_proveedor.razon_social <> '', 
                    persona_proveedor.razon_social,
                    CONCAT(persona_proveedor.apellidos, ' ', persona_proveedor.nombres)) AS nomProveedorReporte,
                IF(persona_empleado.razon_social IS NOT NULL AND persona_empleado.razon_social <> '', 
                    persona_empleado.razon_social,
                    CONCAT(persona_empleado.apellidos, ' ', persona_empleado.nombres)) AS nomEmpleadoReporte,	
                mov_banco.nom_otros AS nomOtros
            FROM 
                caj_bank_movimientos_bancos mov_banco
            INNER JOIN seg_banco banco ON mov_banco.cod_empresa = banco.cod_empresa 
                AND mov_banco.cod_banco = banco.cod_banco
            LEFT JOIN vts_persona_cliente cliente ON mov_banco.cod_empresa = cliente.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_CLIENTE }
                AND mov_banco.cod_beneficiario = cliente.cod_cliente 
            LEFT JOIN persona persona_cliente ON cliente.cod_persona = persona_cliente.cod_persona
            LEFT JOIN cxp_proveedores proveedor ON mov_banco.cod_empresa = proveedor.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_PROVEEDOR }
                AND mov_banco.cod_beneficiario = proveedor.cod_proveedor 
            LEFT JOIN persona persona_proveedor ON proveedor.cod_persona = persona_proveedor.cod_persona
            LEFT JOIN rol_empleado empleado ON mov_banco.cod_empresa = empleado.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_EMPLEADO }
                AND mov_banco.cod_beneficiario = empleado.cod_empleado 
            LEFT JOIN persona persona_empleado ON empleado.cod_persona = persona_empleado.cod_persona
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(mov_banco.cod_mov_bancos) AS cantidad
            FROM 
                caj_bank_movimientos_bancos mov_banco
            INNER JOIN seg_banco banco ON mov_banco.cod_empresa = banco.cod_empresa 
                AND mov_banco.cod_banco = banco.cod_banco
            LEFT JOIN vts_persona_cliente cliente ON mov_banco.cod_empresa = cliente.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_CLIENTE }
                AND mov_banco.cod_beneficiario = cliente.cod_cliente 
            LEFT JOIN persona persona_cliente ON cliente.cod_persona = persona_cliente.cod_persona
            LEFT JOIN cxp_proveedores proveedor ON mov_banco.cod_empresa = proveedor.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_PROVEEDOR }
                AND mov_banco.cod_beneficiario = proveedor.cod_proveedor 
            LEFT JOIN persona persona_proveedor ON proveedor.cod_persona = persona_proveedor.cod_persona
            LEFT JOIN rol_empleado empleado ON mov_banco.cod_empresa = empleado.cod_empresa 
                AND mov_banco.tipo_beneficiario = ${ COD_TIPO_PERSONA_EMPLEADO }
                AND mov_banco.cod_beneficiario = empleado.cod_empleado 
            LEFT JOIN persona persona_empleado ON empleado.cod_persona = persona_empleado.cod_persona
            ${ condiciones }
            `
        );
    }
    
    setLcTimesNames(cnx: EntityManager): Promise<any> {
        return cnx.query(
            `
            SET lc_time_names = 'es_ES';  
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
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