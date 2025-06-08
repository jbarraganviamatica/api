import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxcCabCancelacionModel } from '../../../entities/cxcCabCancelacionModel';

export default class CxcCancelacionCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getByCodCabCancelacion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabCancelacion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cliente.cod_cliente  AS codCliente,
                CONVERT(cab_cancelacion.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                CONVERT(cab_cancelacion.cod_doc_cobrar, CHAR)AS codDocCobrar,
                cab_cancelacion.cod_turno AS codTurno,
                CONCAT(persona_cliente.nombres, ' ', persona_cliente.apellidos) AS cliente,
                cobrador.cod_cobrador as codCobrador,
                CONCAT(persona_cobrador.nombres, ' ', persona_cobrador.apellidos) AS cobrador,
                caja.cod_caja AS codCaja,
                caja.nom_caja AS nombreCaja,
                date_format(cab_cancelacion.fec_cancelacion, '%Y-%m-%d') as fechaCancelacion,
                cab_cancelacion.descripcion,
                cab_cancelacion.cod_ruta AS codRuta
            FROM 
                cxc_cab_cancelacion cab_cancelacion
                left JOIN vts_persona_cliente cliente ON cab_cancelacion.cod_empresa = cliente.cod_empresa 
                AND cab_cancelacion.cod_cliente  = cliente.cod_cliente
                left JOIN persona persona_cliente ON cliente.cod_persona = persona_cliente.cod_persona
                left JOIN cxc_cobrador cobrador ON cab_cancelacion.cod_empresa = cobrador.cod_empresa 
                AND cobrador.cod_cobrador  = cab_cancelacion.cod_cobrador
                left JOIN persona persona_cobrador ON persona_cobrador.cod_persona = cobrador.cod_persona
                left JOIN caj_bank_caja caja ON caja.cod_empresa = cab_cancelacion.cod_empresa
                AND caja.cod_caja = cab_cancelacion.cod_caja
            WHERE
                cab_cancelacion.cod_empresa = ${ codEmpresa }
                AND cab_cancelacion.cod_cab_cancelacion = '${ codCabCancelacion }'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxcCabCancelacionModel): Promise<CxcCabCancelacionModel> {
        return cnx.save(CxcCabCancelacionModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabCancelacion: string, 
        objModelo: CxcCabCancelacionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxcCabCancelacionModel,
            {
                codEmpresa,
                codCabCancelacion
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