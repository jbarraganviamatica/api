import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CajBankCajaModel } from "../../../entities/cajBankCajaModel";

export default class CajBankCajaRepository implements RepositoryInterface {

    getAll(
        cnx: EntityManager,
        condiciones: string
    ): Promise<any[]> { 
        return cnx.query(
            `
            SELECT
                caj_bank_caja.cod_caja AS codCaja,
                caj_bank_caja.nom_caja AS nomCaja,
                (CASE 
                                WHEN caj_bank_caja.tipo_caja  = 'CHC' THEN 'Caja Chica'
                                WHEN caj_bank_caja.tipo_caja = 'COB' THEN 'Caja Cobranza'
                                ELSE ""
                END) AS tipoCaja,
                caj_bank_caja.valor_inicial AS valorInicial,
                caj_bank_caja.valor_actual AS valorActual,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS usuarioResponsable
            FROM
                caj_bank_caja
            LEFT JOIN seg_moneda ON seg_moneda.cod_moneda = caj_bank_caja.cod_moneda
            LEFT JOIN seg_usuario ON seg_usuario.cod_usuario = caj_bank_caja.cod_usuario
            LEFT JOIN persona ON persona.cod_persona = seg_usuario.cod_persona
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT  
                COUNT(caj_bank_caja.cod_caja) AS cantidad
            FROM
                caj_bank_caja
            LEFT JOIN seg_moneda ON seg_moneda.cod_moneda = caj_bank_caja.cod_moneda
            LEFT JOIN seg_usuario ON seg_usuario.cod_usuario = caj_bank_caja.cod_usuario
            LEFT JOIN persona ON persona.cod_persona = seg_usuario.cod_persona
            ${ condiciones }
            `
        );
    }

    getByCodCaja(
        cnx: EntityManager,
        codEmpresa: number,
        codCaja: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caj_bank_caja.cod_caja AS codCaja,
                caj_bank_caja.nom_caja AS nomCaja,
                caj_bank_caja.cod_usuario AS codUsuario,
                caj_bank_caja.tipo_caja AS tipoCaja,
                persona.cod_persona AS codPersona,
                caj_bank_caja.valor_inicial AS valorInicial,
                caj_bank_caja.sec_nro_vale AS secNroVale,
                caj_bank_caja.min_vale AS minVale,
                caj_bank_caja.max_vale AS maxVale,
                caj_bank_caja.max_caja AS maxCaja,
                caj_bank_caja.valor_actual AS valorActual,
                seg_moneda.cod_moneda AS codMoneda,
                caj_bank_caja.cod_cuenta AS codCuenta,
                CONCAT('(', con_plan_cuenta.nro_cuenta_larga, ') ', con_plan_cuenta.nom_cuenta) AS nomCuenta,
                caj_bank_caja.est_caja AS estCaja 
            FROM
                caj_bank_caja
            LEFT JOIN seg_moneda ON seg_moneda.cod_moneda = caj_bank_caja.cod_moneda
            LEFT JOIN seg_usuario ON seg_usuario.cod_usuario = caj_bank_caja.cod_usuario
            LEFT JOIN persona ON persona.cod_persona = seg_usuario.cod_persona
            LEFT JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = caj_bank_caja.cod_empresa
                AND con_plan_cuenta.cod_cuenta = caj_bank_caja.cod_cuenta 
            WHERE
                caj_bank_caja.cod_empresa = ${codEmpresa}
                AND caj_bank_caja.cod_caja = ${codCaja}
            `
        );
    }

    getByCodCajero(
        cnx: EntityManager,
        codEmpresa: number,
        codCajero: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                caja.cod_caja as codCaja,
                caja.valor_actual  as valorActual
            FROM 
                caj_bank_caja caja
            INNER JOIN vts_cajero ON caja.cod_empresa = vts_cajero.cod_empresa 
                and caja.cod_usuario = vts_cajero.cod_usuario  
            WHERE
                caja.cod_empresa = ${ codEmpresa }
            AND vts_cajero.cod_cajero = ${ codCajero }
            AND caja.est_caja = 'A'
            `
        );
    }

    getByNomCaja(
        cnx: EntityManager,
        codEmpresa: number,
        nomCaja: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_caja AS codCaja
            FROM
                caj_bank_caja
            WHERE
                cod_empresa = ${codEmpresa}
                AND nom_caja = '${nomCaja}'
            `
        );
    }

    getByCodUsuario(
        cnx: EntityManager,
        codEmpresa: number,
        codUsuario: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caj_bank_caja.cod_caja as codCaja
            FROM
                caj_bank_caja
            left join con_plan_cuenta on con_plan_cuenta.cod_cuenta = caj_bank_caja.cod_cuenta 
                AND con_plan_cuenta.cod_empresa = caj_bank_caja.cod_empresa
            left join seg_usuario on seg_usuario.cod_usuario = caj_bank_caja.cod_usuario
            left join persona on persona.cod_persona = seg_usuario.cod_persona
            left join seg_moneda on seg_moneda.cod_moneda = caj_bank_caja.cod_moneda
            WHERE
                caj_bank_caja.cod_usuario = ${codUsuario}
                and caj_bank_caja.cod_empresa = ${codEmpresa}
                and caj_bank_caja.tipo_caja = 'CHC'
                and caj_bank_caja.est_caja != 'I'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CajBankCajaModel): Promise<CajBankCajaModel> {
        return cnx.save(CajBankCajaModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCaja: number, 
        objModelo: CajBankCajaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankCajaModel,
            {
                codEmpresa,
                codCaja
            },
            objModelo
        );  
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    getCombo(cnx: EntityManager, codEmpresa: number, tipoCaja: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caja.cod_caja AS codCaja,
                caja.cod_cta_plan AS ctaPlan,
                caja.nom_caja AS nomCaja,
                caja.cod_usuario AS codUsuario,
                caja.valor_inicial AS valorInicial,
                sec_nro_vale AS secNroVale,
                CONCAT(persona.nombres, ' ', persona.apellidos) as usuario
            FROM
                caj_bank_caja caja
            LEFT JOIN seg_usuario ON seg_usuario.cod_usuario = caja.cod_usuario
            LEFT JOIN persona ON persona.cod_persona = seg_usuario.cod_persona 
            WHERE
                caja.cod_empresa = ${codEmpresa}
            AND caja.tipo_caja = '${tipoCaja}'
            AND caja.est_caja  = 'A'
            ORDER BY nom_caja
            `
        );
    }

    getAutocompleteRubro(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_rubro  AS codRubro,
                cod_cuenta AS codCuenta,
                CONCAT('(',cod_rubro , ') ', nom_rubro) AS nomRubro,
                nom_rubro  AS rubro
            FROM
                caj_bank_rubros
            WHERE
                cod_empresa = ${ codEmpresa }
                AND (cod_rubro LIKE '%${ campoBusqueda }%' OR nom_rubro LIKE '%${ campoBusqueda }%')
                AND tipo_rubro  = 'E'
            `
        );
    }

    getAutocompleteTipoCajaAndTipoUsuario(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caja.cod_caja AS codCaja,
                CONCAT (caja.nom_caja, ' (', persona.nombres, ' ', persona.apellidos, ')') AS nomCaja
            FROM
                caj_bank_caja caja
            INNER JOIN seg_usuario usuario ON caja.cod_usuario = usuario.cod_usuario
            INNER JOIN persona ON usuario.cod_persona = persona.cod_persona
            ${ condiciones }
            `
        );
    }

}