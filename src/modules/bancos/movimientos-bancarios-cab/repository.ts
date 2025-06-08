import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
import { 
    COD_TIPO_MOV_CHEQUE, 
    COD_TIPO_MOV_NOT_CREDITO_BCO,
    COD_TIPO_MOV_NOT_DEBITO_BCO, 
    COD_TIPO_PERSONA_CLIENTE, 
    COD_TIPO_PERSONA_EMPLEADO, 
    COD_TIPO_PERSONA_PROVEEDOR 
} from "../../../globals/configuracion/environment";
import { BanControlChequeEstadoEnum } from "../../../enum/banControlChequeEnum";
import { BanMovBancarioCabCondicionesInterface } from "../../../interfaces/financiero/bancos/banMovBancariosCab.interface";

export default class BanMovBancarioCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<CajBankMovimientosBancosModel[]> {
        return cnx.query(
            `
            SELECT
                DISTINCT CONVERT(movimientos_bancos.cod_mov_bancos, CHAR) AS codigo,
                maestro_bancos.nro_cuenta_bancaria AS cuentaBancaria,
                CONCAT(maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) as banco,
                tipo_movimiento.abr_tipo_mov AS tipoMovimiento,
                DATE_FORMAT(movimientos_bancos.fec_movimiento, '%Y-%m-%d') AS fecha,
                movimientos_bancos.num_papeleta_deposito AS nroDocumento,
                movimientos_bancos.descripcion_movimiento AS descripcion,
                IF(persona.razon_social = '' , 
                CONCAT(persona.nombres, ' ', persona.apellidos),
                persona.razon_social) AS persona,
                movimientos_bancos.valor_movimiento AS total,
                (CASE
                    WHEN movimientos_bancos.est_movimiento = 'A' THEN 'Activo'
                    WHEN movimientos_bancos.est_movimiento  = 'I' THEN 'Inactivo'
                END) AS estado  
            FROM
                caj_bank_movimientos_bancos movimientos_bancos
            INNER JOIN caj_bank_maestro_bancos maestro_bancos ON movimientos_bancos.cod_empresa = maestro_bancos.cod_empresa
                AND movimientos_bancos.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            INNER JOIN con_tipo_movimiento tipo_movimiento ON movimientos_bancos.cod_empresa = tipo_movimiento.cod_empresa
                AND movimientos_bancos.cod_tipo_mov = tipo_movimiento.cod_tipo_mov
            LEFT JOIN persona ON movimientos_bancos.cod_persona = persona.cod_persona
                AND maestro_bancos.cod_maestro_bancos = movimientos_bancos.cod_maestro_bancos
            LEFT JOIN caj_bank_det_movimientos_bancos det_movimientos_bancos ON movimientos_bancos.cod_empresa = det_movimientos_bancos.cod_empresa
                AND movimientos_bancos.cod_mov_bancos = det_movimientos_bancos.cod_mov_bancos
            LEFT JOIN seg_banco ON seg_banco.cod_empresa = movimientos_bancos.cod_empresa
                AND seg_banco.cod_banco = maestro_bancos.cod_banco
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(DISTINCT CONVERT(movimientos_bancos.cod_mov_bancos, CHAR)) AS cantidad
            FROM
                caj_bank_movimientos_bancos movimientos_bancos
            INNER JOIN caj_bank_maestro_bancos maestro_bancos ON movimientos_bancos.cod_empresa = maestro_bancos.cod_empresa
                AND movimientos_bancos.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            INNER JOIN con_tipo_movimiento tipo_movimiento ON movimientos_bancos.cod_empresa = tipo_movimiento.cod_empresa
                AND movimientos_bancos.cod_tipo_mov = tipo_movimiento.cod_tipo_mov
            LEFT JOIN persona ON movimientos_bancos.cod_persona = persona.cod_persona
                AND maestro_bancos.cod_maestro_bancos = movimientos_bancos.cod_maestro_bancos
            LEFT JOIN caj_bank_det_movimientos_bancos det_movimientos_bancos ON movimientos_bancos.cod_empresa = det_movimientos_bancos.cod_empresa
                AND movimientos_bancos.cod_mov_bancos = det_movimientos_bancos.cod_mov_bancos
            ${condiciones}
            `
        );
    }

    getAllChequesByCods(
        cnx: EntityManager,
        codEmpresa: number,
        nroActual: number,
        nroCuentaBancaria: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_mov_bancos AS codMovBancos
            FROM 
                caj_bank_movimientos_bancos
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_tipo_mov = ${ COD_TIPO_MOV_CHEQUE }
            AND (est_cheque = '${ BanControlChequeEstadoEnum.Emitido  }' 
                OR est_cheque = '${ BanControlChequeEstadoEnum.Entregado }'
                OR est_cheque IS NULL)
            AND nro_actual = ${ nroActual }
            AND nro_cuenta_bancaria = ${ nroCuentaBancaria }
            `
        );
    }

    getByCodMovBancario(
        cnx: EntityManager,
        codEmpresa: number,
        codMovBancos: string
    ): Promise <any[]> {
        return cnx.query(
          `
            SELECT
                CONVERT(movimientos_bancos.cod_mov_bancos, CHAR) AS codigo,
                movimientos_bancos.cod_maestro_bancos AS codMaestroBancos,
                tipo_movimiento.tip_movimiento AS tipo,
                movimientos_bancos.cod_tipo_mov AS codTipoMov,
                DATE_FORMAT(movimientos_bancos.fec_movimiento, '%Y-%m-%d') AS fecha,
                movimientos_bancos.est_movimiento AS estado,
                CONCAT(maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) AS cuenta,
                seg_banco.nom_banco AS nomBanco,
                maestro_bancos.nro_cuenta_bancaria AS nroCuentaBancaria,
                movimientos_bancos.cod_persona AS codPersona,
                movimientos_bancos.asiento_asignacion AS asientoAsignacion,
                IF(
                    persona.razon_social = '' , 
                    CONCAT(persona.nombres, ' ', persona.apellidos),
                    persona.razon_social
                ) AS persona,
                maestro_bancos.cod_cuenta AS codCuenta,
                movimientos_bancos.cod_banco AS codBanco,
                movimientos_bancos.num_papeleta_deposito AS nroDocumento,
                movimientos_bancos.valor_movimiento AS valorMovimiento,
                movimientos_bancos.est_conciliacion AS estConciliacion,
                movimientos_bancos.nom_beneficiario AS nomBeneficiario,
                DATE_FORMAT(movimientos_bancos.fecha_entrega_cheque, '%Y-%m-%d') AS fechaEntregaCheque,
                movimientos_bancos.nro_actual AS nroCheque,
                CONVERT(movimientos_bancos.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                movimientos_bancos.descripcion_movimiento AS descripcion
            FROM
                caj_bank_movimientos_bancos movimientos_bancos
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON movimientos_bancos.cod_empresa = maestro_bancos.cod_empresa
                AND movimientos_bancos.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            LEFT JOIN seg_banco ON maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND maestro_bancos.cod_banco = seg_banco.cod_banco
            LEFT JOIN con_tipo_movimiento tipo_movimiento ON movimientos_bancos.cod_empresa = tipo_movimiento.cod_empresa
                AND movimientos_bancos.cod_tipo_mov = tipo_movimiento.cod_tipo_mov
            LEFT JOIN persona ON movimientos_bancos.cod_persona = persona.cod_persona
                AND maestro_bancos.cod_maestro_bancos = movimientos_bancos.cod_maestro_bancos
            LEFT JOIN caj_bank_det_movimientos_bancos det_movimientos_bancos ON movimientos_bancos.cod_empresa = det_movimientos_bancos.cod_empresa
                AND movimientos_bancos.cod_mov_bancos = det_movimientos_bancos.cod_mov_bancos
            LEFT JOIN con_plan_cuenta ON maestro_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND maestro_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
            WHERE 
                movimientos_bancos.cod_empresa = ${codEmpresa} 
            AND movimientos_bancos.cod_mov_bancos = '${codMovBancos}'
            `
        );
    }

    getAllEstadoCuenta(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(mov_bancos.cod_mov_bancos, CHAR) AS codMovBancos,
                DATE_FORMAT(mov_bancos.fec_movimiento, '%Y-%m-%d') AS fecha,
                (CASE 
                    WHEN mov_bancos.tipo_beneficiario  = ${COD_TIPO_PERSONA_CLIENTE} THEN 
                        IF(
                            persona_cliente .razon_social = '', 
                            concat(persona_cliente.nombres, ' ', persona_cliente.apellidos), 
                            persona_cliente.razon_social
                        )
                    WHEN mov_bancos.tipo_beneficiario  = ${COD_TIPO_PERSONA_PROVEEDOR} THEN 
                        IF(
                            persona_proveedor.nombre_comercial  = '', 
                            concat(persona_proveedor.nombres, ' ', persona_proveedor.apellidos), 
                            persona_proveedor.nombre_comercial 
                        )
                    WHEN mov_bancos.tipo_beneficiario  = ${COD_TIPO_PERSONA_EMPLEADO} THEN 
                        IF(
                            persona_empleado  .razon_social = '', 
                            concat(persona_empleado.nombres, ' ', persona_empleado.apellidos), 
                            persona_empleado.razon_social
                        )
                END) AS beneficiario,
                (CASE 
                    WHEN mov_bancos.cod_tipo_mov  = ${COD_TIPO_MOV_NOT_CREDITO_BCO} THEN CONCAT(tipo_mov.abr_tipo_mov ,'-',
                        mov_bancos.cod_mov_bancos, '-',
                        mov_bancos.cod_cab_transaccion, '-',
                        mov_bancos.num_nota)
                    WHEN mov_bancos.cod_tipo_mov  = ${COD_TIPO_MOV_NOT_DEBITO_BCO} THEN CONCAT(tipo_mov.abr_tipo_mov,'-',
                        mov_bancos.cod_mov_bancos, '-',
                        mov_bancos.cod_cab_transaccion, '-',
                        mov_bancos.num_nota)
                    WHEN mov_bancos.cod_tipo_mov  = ${COD_TIPO_MOV_CHEQUE} THEN CONCAT(tipo_mov.abr_tipo_mov,'-',
                        mov_bancos.cod_mov_bancos, '-',
                        mov_bancos.cod_cab_transaccion, '-',
                        mov_bancos.nro_actual)
                ELSE CONCAT(tipo_mov.nom_tipo_mov,'-',
                        mov_bancos.cod_mov_bancos, '-',
                        mov_bancos.cod_cab_transaccion, '-',
                        mov_bancos.num_papeleta_deposito)
                END) AS tipoMov,
                mov_bancos.cod_tipo_mov AS codTipoMov,
                mov_bancos.descripcion_movimiento AS descripcion,
                mov_bancos.valor_movimiento AS valor
            FROM
                caj_bank_movimientos_bancos mov_bancos
            LEFT JOIN seg_empresa ON seg_empresa.cod_empresa = mov_bancos.cod_empresa
            LEFT JOIN caj_bank_chequera ON caj_bank_chequera.cod_empresa = mov_bancos.cod_empresa
                AND caj_bank_chequera.cod_maestro_bancos = mov_bancos.cod_maestro_bancos
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON maestro_bancos.cod_empresa = mov_bancos.cod_empresa
                AND maestro_bancos.cod_maestro_bancos = mov_bancos.cod_maestro_bancos
            LEFT JOIN con_tipo_movimiento tipo_mov ON tipo_mov.cod_empresa = mov_bancos.cod_empresa
                AND tipo_mov.cod_tipo_mov = mov_bancos.cod_tipo_mov
            LEFT JOIN vts_persona_cliente cliente ON  cliente.cod_empresa = mov_bancos.cod_empresa
                AND cliente.cod_cliente  = mov_bancos.cod_beneficiario 
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_CLIENTE}
            LEFT JOIN persona persona_cliente ON persona_cliente.cod_persona = cliente.cod_persona
            LEFT JOIN cxp_proveedores  proveedor ON  proveedor.cod_empresa = mov_bancos.cod_empresa
                AND proveedor.cod_proveedor  = mov_bancos.cod_beneficiario  
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR}
            LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = proveedor.cod_persona
            LEFT JOIN rol_empleado empleado ON  empleado.cod_empresa = mov_bancos.cod_empresa
                AND empleado.cod_empleado  = mov_bancos.cod_beneficiario  
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_EMPLEADO}
            LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = empleado.cod_persona
            LEFT JOIN seg_banco ON seg_banco.cod_empresa = mov_bancos.cod_empresa
                AND seg_banco.cod_banco = mov_bancos.cod_banco   
            ${ condiciones }
            `
        );
    }

    getAllEstadoCuentaCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                caj_bank_movimientos_bancos mov_bancos
            LEFT JOIN seg_empresa ON seg_empresa.cod_empresa = mov_bancos.cod_empresa
            LEFT JOIN caj_bank_chequera ON caj_bank_chequera.cod_empresa = mov_bancos.cod_empresa
                AND caj_bank_chequera.cod_maestro_bancos = mov_bancos.cod_maestro_bancos
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON maestro_bancos.cod_empresa = mov_bancos.cod_empresa
                AND maestro_bancos.cod_maestro_bancos = mov_bancos.cod_maestro_bancos
            LEFT JOIN con_tipo_movimiento tipo_mov ON tipo_mov.cod_empresa = mov_bancos.cod_empresa
                AND tipo_mov.cod_tipo_mov = mov_bancos.cod_tipo_mov
            LEFT JOIN vts_persona_cliente cliente ON  cliente.cod_empresa = mov_bancos.cod_empresa
                AND cliente.cod_cliente  = mov_bancos.cod_beneficiario 
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_CLIENTE}
            LEFT JOIN persona persona_cliente ON persona_cliente.cod_persona = cliente.cod_persona
            LEFT JOIN cxp_proveedores  proveedor ON  proveedor.cod_empresa = mov_bancos.cod_empresa
                AND proveedor.cod_proveedor  = mov_bancos.cod_beneficiario  
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR}
            LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = proveedor.cod_persona
            LEFT JOIN rol_empleado empleado ON  empleado.cod_empresa = mov_bancos.cod_empresa
                AND empleado.cod_empleado  = mov_bancos.cod_beneficiario  
                AND mov_bancos.tipo_beneficiario = ${COD_TIPO_PERSONA_EMPLEADO}
            LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = empleado.cod_persona
            LEFT JOIN seg_banco ON seg_banco.cod_empresa = mov_bancos.cod_empresa
                AND seg_banco.cod_banco = mov_bancos.cod_banco   
            ${ condiciones }
            `
        );
    }

    getAllDepositosPorAsignar(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(mov_bancos.cod_mov_bancos, CHAR) AS codMovBancos,
                mov_bancos.num_comprobante_egreso AS comprobante,
                seg_banco.nom_banco AS banco,
                DATE_FORMAT(mov_bancos.fec_movimiento, '%Y-%m-%d') AS fecMovimiento,
                mov_bancos.valor_movimiento AS valor,
                mov_bancos.descripcion_movimiento AS concepto,
                con_tipo_movimiento.nom_tipo_mov AS tipoMov,
                mov_bancos.cod_beneficiario AS codBeneficiario,
                mov_bancos.tipo_beneficiario AS tipoBeneficiario,
                DATE_FORMAT(mov_bancos.fecha_asignacion , '%Y-%m-%d') AS fecAsignacion
            FROM
                caj_bank_movimientos_bancos mov_bancos
            LEFT JOIN seg_banco ON seg_banco.cod_empresa = mov_bancos.cod_empresa 
                AND seg_banco.cod_banco = mov_bancos.cod_banco
            LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa = mov_bancos.cod_empresa 
                AND con_tipo_movimiento.cod_tipo_mov  = mov_bancos.cod_tipo_mov
            LEFT JOIN con_cab_transaccion ON mov_bancos.cod_empresa = con_cab_transaccion.cod_empresa 
                AND mov_bancos.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion 
            ${ condiciones }
            `
        );
    }

    getAllDepositosPorAsignarCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                caj_bank_movimientos_bancos mov_bancos
            LEFT JOIN seg_banco ON seg_banco.cod_empresa = mov_bancos.cod_empresa 
                AND seg_banco.cod_banco = mov_bancos.cod_banco
            LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa = mov_bancos.cod_empresa 
                AND con_tipo_movimiento.cod_tipo_mov  = mov_bancos.cod_tipo_mov
            LEFT JOIN con_cab_transaccion ON mov_bancos.cod_empresa = con_cab_transaccion.cod_empresa 
                AND mov_bancos.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion 
            ${ condiciones }
            `
        );
    }

    getSaldoAnterior(
        cnx: EntityManager,
        objCond: BanMovBancarioCabCondicionesInterface,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                IFNULL(SUM(IFNULL(valor_movimiento , 0)), 0) AS saldoAnterior
            FROM
                caj_bank_movimientos_bancos 
            WHERE
                cod_empresa = ${objCond.codEmpresa}
			    AND cod_banco = ${objCond.codBanco}
			    AND nro_cuenta_bancaria = ${objCond.nroCuenta}
			    AND cod_tipo_mov IN (${objCond.tipoMov})
			    AND DATE(fec_movimiento) < '${objCond.fecha}'
			    AND est_movimiento <> 'I'
            `
        );
    }

    getByCodCabTransaccion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabTransaccion: string
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                CONVERT(cod_mov_bancos, CHAR) AS codMovBancos,
                est_conciliacion AS estConciliacion
            FROM
                caj_bank_movimientos_bancos 
            WHERE 
                cod_empresa = ${ codEmpresa } 
            AND cod_cab_transaccion = '${ codCabTransaccion }'
            `
        );
    }

    getByCodAnticipo(
        cnx: EntityManager,
        codEmpresa: number,
        codAnticipo: number
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                convert(cod_mov_bancos, CHAR) AS codMovBancos,
                convert(cod_cab_transaccion , CHAR) AS codCabTransaccion  
            FROM
                caj_bank_movimientos_bancos 
            WHERE 
                cod_empresa = ${codEmpresa}
                AND cod_anticipo = ${codAnticipo}
                AND est_costo_transferencia = 'S'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankMovimientosBancosModel): Promise<CajBankMovimientosBancosModel> {
        return cnx.save(CajBankMovimientosBancosModel, objModelo)
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMovBancos: string, 
        objModelo: CajBankMovimientosBancosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankMovimientosBancosModel,
            {
                codEmpresa,
                codMovBancos
            },
            objModelo
        );  
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMovBancos: string, 
        objModelo: CajBankMovimientosBancosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankMovimientosBancosModel,
            {
                codEmpresa,
                codMovBancos
            },
            objModelo
        );
    } 
}