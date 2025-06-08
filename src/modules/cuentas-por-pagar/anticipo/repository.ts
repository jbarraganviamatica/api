import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpAnticipoModel } from "../../../entities/cxpAnticipoModel";
import { CxpAnticipoAutocompleteInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnticipo.interface";

export default class CxpAnticipoRepository implements RepositoryInterface {
  	
	getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
    	return cnx.query(
      	`
            SELECT 
                anticipo.cod_anticipo AS codAnticipo,
                anticipo.cod_proveedor AS codProveedor,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nomProveedor,
                DATE_FORMAT(anticipo.fec_anticipo , '%Y-%m-%d') AS fecha,
                anticipo.cod_forma_pago AS codFormaPago,
                fpago.descripcion  AS formaPago,
                anticipo.valor_anticipo AS valorAnticipo,
                anticipo.descripcion_ant AS descripcion,
                (CASE 
                     WHEN anticipo.est_uso_anticipo  = 'P' THEN 'PARCIAL'
                     WHEN anticipo.est_uso_anticipo = 'T' THEN 'TOTAL'
                     WHEN anticipo.est_uso_anticipo = 'N' THEN 'NO USADO'
                     END) AS estadoUso
            FROM 
                cxp_anticipo anticipo
                INNER JOIN cxp_proveedores proveedor ON proveedor.cod_empresa = anticipo.cod_empresa
                AND proveedor.cod_proveedor = anticipo.cod_proveedor
                INNER JOIN persona ON persona.cod_persona = proveedor.cod_persona
                INNER JOIN cxp_forma_pago fpago ON fpago.cod_empresa = anticipo.cod_empresa
                AND fpago.cod_forma_pago = anticipo.cod_forma_pago
                INNER JOIN cxp_mov_pagos mpagos ON mpagos.cod_empresa = anticipo.cod_empresa
                AND mpagos.cod_anticipo = anticipo.cod_anticipo
            ${condiciones}
            `
    	);
  	}

  	getAllReporte(cnx: EntityManager, condiciones: string): Promise<any[]> {
    	return cnx.query(
      		`
            SELECT 
                cxp_anticipo.cod_anticipo as codAnticipo, 
                if(persona.razon_social = '', concat(persona.nombres, ' ', persona.apellidos), persona.razon_social) as nomProveedor,
                DATE_FORMAT(cxp_anticipo.fec_anticipo, '%Y-%m-%d') as fecAnticipo, 
                cxp_forma_pago.descripcion as formaPago,
                cxp_anticipo.valor_anticipo as valorAnticipo,
                cxp_anticipo.valor_usado  as valorUsado,
							 (cxp_anticipo.valor_anticipo - cxp_anticipo.valor_usado) as saldo
            FROM
                cxp_anticipo 
                LEFT join cxp_proveedores on cxp_anticipo.cod_empresa = cxp_proveedores.cod_empresa and cxp_anticipo.cod_proveedor = cxp_proveedores.cod_proveedor
                left join persona on cxp_proveedores.cod_persona = persona.cod_persona
                inner join cxp_forma_pago on cxp_forma_pago.cod_empresa = cxp_anticipo.cod_empresa and cxp_forma_pago.cod_forma_pago = cxp_anticipo.cod_forma_pago
                left join cxp_mov_pagos on cxp_mov_pagos.cod_empresa = cxp_anticipo.cod_empresa and  cxp_mov_pagos.cod_anticipo = cxp_anticipo.cod_anticipo
            ${condiciones}
            `
    	);
  	}

  	getByCodAnticipo(
    	cnx: EntityManager,
    	codEmpresa: number,
    	codAnticipo: number
  	): Promise<any[]> {
    	return cnx.query(
      		`
            SELECT
                anticipo.cod_anticipo AS codAnticipo,
                anticipo.cod_proveedor AS codProveedor,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nomProveedor,
                DATE_FORMAT(anticipo.fec_anticipo , '%Y-%m-%d') AS fecha,
                anticipo.cod_forma_pago AS codFormaPago,
                fpago.descripcion  AS formaPago,
                anticipo.valor_anticipo AS valorAnticipo,
                anticipo.valor_usado AS valorUsado,
                anticipo.cod_cab_transaccion as codCabTransaccion,
                mb.cod_banco AS codBanco,
                mb.est_conciliacion AS estConciliacion,
                caj_bank_maestro_bancos.nro_cuenta_bancaria AS nroCuentaBanco,
                CONCAT(caj_bank_maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) AS cuentaBancario,
                anticipo.cod_mov_caja AS codMovCaja,
                cbmc.cod_caja  AS codCaja,
                cbmc.cod_rubro  AS codRubro,
                CONCAT('(',caj_bank_rubros.cod_rubro , ') ', caj_bank_rubros.nom_rubro) AS nomRubro,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                anticipo.descripcion_ant AS descripcion,
                anticipo.est_anticipo AS estAnticipo
            FROM
                cxp_anticipo anticipo
                INNER JOIN cxp_proveedores proveedor ON proveedor.cod_empresa = anticipo.cod_empresa
                AND proveedor.cod_proveedor = anticipo.cod_proveedor
                INNER JOIN persona ON persona.cod_persona = proveedor.cod_persona
                INNER JOIN cxp_forma_pago fpago ON fpago.cod_empresa = anticipo.cod_empresa
                AND fpago.cod_forma_pago = anticipo.cod_forma_pago
                LEFT JOIN caj_bank_movimiento_caja cbmc ON cbmc.cod_empresa = anticipo.cod_empresa
                AND cbmc.sec_movimientos_caja  = anticipo.cod_mov_caja
                LEFT JOIN caj_bank_movimientos_bancos mb ON mb.cod_empresa = anticipo.cod_empresa
                AND mb.cod_anticipo = anticipo.cod_anticipo
                LEFT JOIN caj_bank_maestro_bancos ON caj_bank_maestro_bancos.cod_empresa = anticipo.cod_empresa
                AND caj_bank_maestro_bancos.cod_maestro_bancos = mb.cod_maestro_bancos
                LEFT JOIN seg_banco ON seg_banco.cod_empresa = anticipo.cod_empresa
                AND seg_banco.cod_banco = caj_bank_maestro_bancos.cod_banco
                LEFT JOIN con_plan_cuenta ON caj_bank_maestro_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND caj_bank_maestro_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
                LEFT JOIN caj_bank_rubros ON caj_bank_rubros.cod_empresa = anticipo.cod_empresa
                AND caj_bank_rubros.cod_rubro=cbmc.cod_rubro    
            WHERE
                anticipo.cod_empresa = ${codEmpresa}
                AND anticipo.cod_anticipo = ${codAnticipo}
            `
    	);
  	}

  	getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
    	return cnx.query(
      		`
            SELECT 
                COUNT(anticipo.cod_anticipo) AS cantidad
            FROM 
                cxp_anticipo anticipo
                INNER JOIN cxp_proveedores proveedor ON proveedor.cod_empresa = anticipo.cod_empresa
                AND proveedor.cod_proveedor = anticipo.cod_proveedor
                INNER JOIN persona ON persona.cod_persona = proveedor.cod_persona
                INNER JOIN cxp_forma_pago fpago ON fpago.cod_empresa = anticipo.cod_empresa
                AND fpago.cod_forma_pago = anticipo.cod_forma_pago
                INNER JOIN cxp_mov_pagos mpagos ON mpagos.cod_empresa = anticipo.cod_empresa
                AND mpagos.cod_anticipo = anticipo.cod_anticipo
                INNER JOIN cxp_abono_cuota abono ON abono.cod_empresa = anticipo.cod_empresa
                AND abono.cod_movimiento = mpagos.cod_movimiento
            ${condiciones}
            `
    	);
  	}

    getAutocompleteAnticipo(
        cnx: EntityManager,
        condiciones: CxpAnticipoAutocompleteInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cxp_anticipo.cod_anticipo as codAnticipo,
                CONCAT('ANT#',cxp_anticipo.cod_anticipo,' ',cxp_anticipo.valor_anticipo,' ',cxp_anticipo.descripcion_ant) as anticipo,
                cxp_anticipo.valor_anticipo as valor,
                cxp_anticipo.valor_usado as valorUsado,
                cxp_anticipo.cod_cta_anticipo as codCuentaAnticipo,
                forma_pago.cod_forma_pago as codFormaPago,
                forma_pago.descripcion 
            FROM
                cxp_anticipo
            LEFT JOIN cxp_forma_pago forma_pago ON forma_pago.cod_empresa = cxp_anticipo.cod_empresa
                AND forma_pago.cod_forma_pago = cxp_anticipo.cod_forma_pago
            LEFT JOIN cxp_proveedores proveedor ON proveedor.cod_empresa  = cxp_anticipo.cod_empresa 
                AND proveedor.cod_proveedor = cxp_anticipo.cod_proveedor
            WHERE
                cxp_anticipo.cod_empresa = ${condiciones.codEmpresa}
                AND cxp_anticipo.cod_proveedor = ${condiciones.codProveedor}
                AND cxp_anticipo.est_uso_anticipo != 'T'
                AND cxp_anticipo.est_anticipo = 'A'
                AND (cxp_anticipo.cod_anticipo  like UPPER('%${condiciones.campoBusqueda}%') OR
                cxp_anticipo.fec_anticipo  like UPPER('%${condiciones.campoBusqueda}%')  OR
                forma_pago.descripcion like UPPER('%${condiciones.campoBusqueda}%') )
            `
        );
    }

  	getAllCountReporte(cnx: EntityManager, condiciones: string): Promise<any[]> {
    	return cnx.query(
      		`
        	SELECT COUNT(*) as cantidad
            FROM (
                SELECT 
                    cxp_anticipo.cod_anticipo as codAnticipo, 
                    if(persona.razon_social = '', concat(persona.nombres, ' ', persona.apellidos), persona.razon_social) as nomProveedor,
                    date(cxp_anticipo.fec_anticipo) as fecAnticipo, 
                    cxp_forma_pago.descripcion as formaPago,
                    cxp_anticipo.valor_anticipo as valorAnticipo,
                    IFNULL(sum(if(ifnull(cxp_abono_cuota.est_tipo_pago,'AN') = 'AN',0,cxp_mov_pagos.valor_uso_anticipo)),0) as valorUsadoHistorico,
                    cxp_anticipo.valor_anticipo - IFNULL(sum(if(ifnull(cxp_abono_cuota.est_tipo_pago,'AN') = 'AN',0,cxp_mov_pagos.valor_uso_anticipo)),0) as saldoHistorico
                FROM
                    cxp_anticipo
                    LEFT join cxp_proveedores on cxp_anticipo.cod_empresa = cxp_proveedores.cod_empresa and cxp_anticipo.cod_proveedor = cxp_proveedores.cod_proveedor
                    left join persona on cxp_proveedores.cod_persona = persona.cod_persona
                    inner join cxp_forma_pago on cxp_forma_pago.cod_empresa = cxp_anticipo.cod_empresa and cxp_forma_pago.cod_forma_pago = cxp_anticipo.cod_forma_pago
                    left join cxp_mov_pagos on cxp_mov_pagos.cod_empresa = cxp_anticipo.cod_empresa and  cxp_mov_pagos.cod_anticipo = cxp_anticipo.cod_anticipo
            ${condiciones}
            ) AS anticipo 
            `
    	);
  	}

  	insert(
    	cnx: EntityManager,
    	objModelo: CxpAnticipoModel
  	): Promise<CxpAnticipoModel> {
    	return cnx.save(CxpAnticipoModel, objModelo);
  	}

  	update(
    	cnx: EntityManager,
    	codEmpresa: number,
    	codAnticipo: number,
    	objModelo: CxpAnticipoModel
  	): Promise<UpdateResult> {
    	return cnx.update(
      		CxpAnticipoModel,
      		{	
        		codEmpresa,
        		codAnticipo,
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
    	throw new Error("Method not implemented.");
  	}
}
