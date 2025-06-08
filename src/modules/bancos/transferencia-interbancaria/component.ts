import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { 
    ConTransferenciaInterGetAllInterface, 
    ConTransferenciaInterProcesoInterface 
} from '../../../interfaces/financiero/bancos/conTransferenciaInter.interface';
import { CajBankTransferenciasInterbancariasModel } from '../../../entities/cajBankTransferenciaInterbancariasModel';
import ConTransferenciasInterRepository from './repository';

export default class ConTransferenciasInterComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conTransferenciasInterRepository = new ConTransferenciasInterRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await conTransferenciasInterRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await conTransferenciasInterRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConTransferenciaInterGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            fechaDesde,
            fechaHasta,
            codBancoCre,
            codBancoDeb
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cbti.cod_empresa = ${codEmpresa}\n`;

        condiciones += codBancoCre != 'null' ? `AND cbti.cod_banco_cre  = (select cod_banco  from caj_bank_maestro_bancos  where cod_empresa = ${codEmpresa} and cod_maestro_bancos = ${codBancoCre} limit 1 )` : '';
        condiciones += codBancoDeb != 'null' ? `AND cbti.cod_banco_deb  = (select cod_banco  from caj_bank_maestro_bancos  where cod_empresa = ${codEmpresa} and cod_maestro_bancos = ${codBancoDeb} limit 1 )` : '';
        
        condiciones += campoBusqueda ? `AND cbti.cod_transferencia = '${campoBusqueda}'` : '';
        condiciones += fechaDesde ? `AND DATE(cbti.fecha_transferencia) BETWEEN '${fechaDesde}' AND '${fechaHasta}'` : '';
        condiciones += "AND cbti.estado = 'A'";
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getByCodTransferenciaInter(
        cnx: CnxInterface,
        codEmpresa: number,        
        codTransferencia: number,
    ) {
        return new ConTransferenciasInterRepository().getByCodTransferenciaInter(
            cnx.cnxConsulta,
            codEmpresa,
            codTransferencia
        );
    }

    async insert(cnx: CnxInterface, payload: ConTransferenciaInterProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_transferencia'
            );

            const cajBankTransferenciasInterbancariasModel                  = payload as unknown as CajBankTransferenciasInterbancariasModel;
            cajBankTransferenciasInterbancariasModel.codTransferencia       = valParametro;
            cajBankTransferenciasInterbancariasModel.estado                 = 'A';
            
            const respInsertar = await new ConTransferenciasInterRepository().insert(cnx.cnxProceso, cajBankTransferenciasInterbancariasModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('transferencia interbancaria'));

            return cajBankTransferenciasInterbancariasModel.codTransferencia;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTransferencia: number,
        payload: ConTransferenciaInterProcesoInterface
    ) {
        try {
            const cajBankTransferenciasInterbancariasModel = payload as unknown as CajBankTransferenciasInterbancariasModel;

            const respActualizar = await new ConTransferenciasInterRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codTransferencia,
                cajBankTransferenciasInterbancariasModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('transferencia interbancaria'));
            
            return codTransferencia;
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codTransferencia: number) {
        try {
            const cajBankTransferenciasInterbancariasModel = new CajBankTransferenciasInterbancariasModel();
            cajBankTransferenciasInterbancariasModel.estado = 'I';
            
            const respActualizar = await new ConTransferenciasInterRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codTransferencia,
                cajBankTransferenciasInterbancariasModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('transferencia interbancaria'));
            
            return codTransferencia;
            
        } catch (error) {
            throw error;
        }
    }
}