import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { BanPagoProvSolicPagoAprobQueryInterface } from "../../../interfaces/financiero/bancos/banPagoProvSolicPagoAprob.interface";

export default class CajBankPagoProvSolicPagoAprobRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
 
    getAllAvanzado(cnx: EntityManager, objQuery: BanPagoProvSolicPagoAprobQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                mov.cod_movimiento as codMovimiento,
                mov.cod_cab_transaccion as codCabTransaccion,
                mov.cod_tipo_comprobante as codTipoComprobante,
                mov.cod_tipo_sustento as codTipoSustento,
                IFNULL(mov.cod_proveedor,mov.cod_beneficiario) as codBeneficiario,
                tipo_comprobante.nom_corto as tipo,
                mov.serie1_mov as serie1,
                mov.serie2_mov as serie2,
                CONCAT(mov.serie1_mov,"-",mov.serie2_mov, '-', mov.num_movimiento) as numFactura,
                mov.num_movimiento as numMovimiento,
                mov.asiento_anulacion as asientoAnulacion,
                seg_banco.nom_banco as banco,
	            maestro_banco.nro_cuenta_bancaria as cuentaBanco,
	            maestro_banco.cod_maestro_bancos as codMaestroBanco,
	            DATE_FORMAT(mov.fec_ingreso, '%Y-%m-%d') AS fecIngreso,
	            DATE_FORMAT(mov.fec_documento , '%Y-%m-%d') AS fecDocumento,
	            cuota_mov.sec_cuota as cuota,
	            cuota_mov.valor_cuota as valor,
	            cuota_mov.abono,
	            cuota_mov.saldo,
	            DATE_FORMAT(mov.fec_vencimiento  , '%Y-%m-%d') AS fecVencimiento,
	            mov.concepto as concepto,
	            (CASE 
                    WHEN mov.est_aprobacion  = 'A' THEN 'Aprobadas'
                END) AS estado,
                ${objQuery.camposSelect}
            FROM
                cxp_movimientos mov
                left join sri_tipo_comprobante tipo_comprobante on tipo_comprobante .cod_empresa =  mov.cod_empresa
	                and tipo_comprobante.cod_tipo_comprobante = mov.cod_tipo_comprobante
                inner join cxp_cuota_movimiento cuota_mov on cuota_mov.cod_empresa  =  mov.cod_empresa
	                and cuota_mov.cod_movimiento = mov.cod_movimiento
	                and (cuota_mov.tipo_cuota is null or cuota_mov.tipo_cuota != "R") 
	                and (cuota_mov.est_pago_cuota is null or cuota_mov.est_pago_cuota != "T") 
	                and cuota_mov.est_aprobacion = "AP"
                left join caj_bank_maestro_bancos maestro_banco on maestro_banco.cod_empresa =  mov.cod_empresa
	                and maestro_banco.cod_maestro_bancos = mov.cod_maestro_banco
                left join seg_banco on seg_banco.cod_empresa = mov.cod_empresa
	                and seg_banco.cod_banco = maestro_banco.cod_banco
                ${ objQuery.relacionesTabla }
                ${ objQuery.condiciones }
            `
        );
    }

    getAllAvanzadoCount(cnx: EntityManager, objQuery: BanPagoProvSolicPagoAprobQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(mov.cod_movimiento) AS cantidad
            FROM 
                cxp_movimientos mov
            left join sri_tipo_comprobante tipo_comprobante on tipo_comprobante .cod_empresa =  mov.cod_empresa
                and tipo_comprobante.cod_tipo_comprobante = mov.cod_tipo_comprobante
            inner join cxp_cuota_movimiento cuota_mov on cuota_mov.cod_empresa  =  mov.cod_empresa
                and cuota_mov.cod_movimiento = mov.cod_movimiento
                and (cuota_mov.tipo_cuota is null or cuota_mov.tipo_cuota != "R") 
                and (cuota_mov.est_pago_cuota is null or cuota_mov.est_pago_cuota != "T") 
                and cuota_mov.est_aprobacion = "AP"
            left join caj_bank_maestro_bancos maestro_banco on maestro_banco.cod_empresa =  mov.cod_empresa
                and maestro_banco.cod_maestro_bancos = mov.cod_maestro_banco
            left join seg_banco on seg_banco.cod_empresa = mov.cod_empresa
                and seg_banco.cod_banco = maestro_banco.cod_banco
            ${ objQuery.relacionesTabla }
            ${ objQuery.condiciones }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}