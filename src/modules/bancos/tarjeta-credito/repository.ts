import { BanTarjetaCreditoGetBinTarjetaInterface } from "../../../interfaces/bancos/reimpresion-cheque/banTarjetaCredito.interface";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CajBankTarjetaCreditoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                tarjeta_credito.cod_tarjeta  AS codTarjeta,
                tarjeta_credito.bin_tarjeta  as binTarjeta,
                tarjeta_credito.nombre,
                tarjeta_credito.tipo_tarjeta as tipoTarjeta,
                plan_cuenta.cod_cuenta as codCuenta,
                plan_cuenta.nom_cuenta as nomCuenta
            FROM
                caj_bank_tarjeta_credito tarjeta_credito
            LEFT JOIN caj_bank_tipo_tarjeta tipo_tarjeta on tipo_tarjeta.cod_empresa = tarjeta_credito.cod_empresa
            	AND tipo_tarjeta.cod_tipo_tarjeta = tarjeta_credito.cod_tipo_tarjeta
            LEFT JOIN con_plan_cuenta plan_cuenta ON plan_cuenta.cod_empresa = tarjeta_credito.cod_empresa
            	AND plan_cuenta.cod_cuenta = tipo_tarjeta.cod_cuenta
            WHERE
                tarjeta_credito.cod_empresa = ${codEmpresa}
                AND (tarjeta_credito.cod_tarjeta  LIKE '%${campoBusqueda}%' OR tarjeta_credito.nombre  LIKE '%${campoBusqueda}%')
                AND tarjeta_credito.estado  = 'A' 
            `
        );
    }

    getBinTarjeta(
        cnx: EntityManager,
        objFiltros: BanTarjetaCreditoGetBinTarjetaInterface, 
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                tarjeta_credito.cod_tarjeta  AS codTarjeta,
                tarjeta_credito.bin_tarjeta  as binTarjeta,
                tarjeta_credito.nombre,
                tarjeta_credito.cod_tipo_tarjeta AS codTipoTarjeta,
                tarjeta_credito.tipo_tarjeta as tipoTarjeta,
                tarjeta_credito.cod_banco_propietario as codBancoPropietario,
                tarjeta_credito.cod_banco_facturacion as codBancoFacturacion
            FROM
                caj_bank_tarjeta_credito tarjeta_credito
            WHERE
                tarjeta_credito.cod_empresa = ${objFiltros.codEmpresa}
                AND tarjeta_credito.cod_sucursal = ${objFiltros.codSucursal}
                AND tarjeta_credito.bin_tarjeta = '${objFiltros.binTarjeta}'
                AND tarjeta_credito.estado  = 'A' 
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