import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { ConRubroBancoGetAllInterface, ConRubroBancoProcesoInterface } from '../../../interfaces/financiero/bancos/conRubroBanco.interface';
import { CajBankRubroBancoModel } from '../../../entities/cajBankRubroBancoModel';
import ConRubroBancoRepository from './repository';


export default class ConRubroBancoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conRubroBancoRepository = new ConRubroBancoRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await conRubroBancoRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await conRubroBancoRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConRubroBancoGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            estado
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cbrb.cod_empresa = ${codEmpresa}\n`;
        
        condiciones += campoBusqueda
            ? `AND (cbrb.cod_rubro_banco LIKE UPPER ('%${campoBusqueda}%') 
                OR UPPER(cbrb.nom_rubro_banco) LIKE UPPER('%${ campoBusqueda }%'))\n` 
            : '';
        condiciones += estado ? `AND cbrb.estado = '${estado}'\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getByCodRubroBanco(
        cnx: CnxInterface,
        codEmpresa: number,        
        codRubroBanco: number
    ) {
        return new ConRubroBancoRepository().getByCodRubroBanco(
            cnx.cnxConsulta,
            codEmpresa,
            codRubroBanco
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new ConRubroBancoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    async insert(cnx: CnxInterface, payload: ConRubroBancoProcesoInterface) {
        try {

            const cajBankRubroBancoModel               = payload as CajBankRubroBancoModel;
            cajBankRubroBancoModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            cajBankRubroBancoModel.fecIngreso          = new Date();

            const respInsertar = await new ConRubroBancoRepository().insert(cnx.cnxProceso, cajBankRubroBancoModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('rubro banco'));

            return cajBankRubroBancoModel.codRubroBanco;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codRubroBanco: number,
        payload: ConRubroBancoProcesoInterface
    ) {
        try {
            const cajBankRubroBancoModel             = payload as CajBankRubroBancoModel;
            cajBankRubroBancoModel.codUsuarioAct     = global.usuarioSistema.codUsuario;
            cajBankRubroBancoModel.fecActualiza      = new Date();

            const respActualizar = await new ConRubroBancoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codRubroBanco,
                cajBankRubroBancoModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('rubro banco'));
            
            return codRubroBanco;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codRubroBanco: number
    ) {
        try {
            const cajBankRubroBancoModel            = new CajBankRubroBancoModel();
            cajBankRubroBancoModel.estado           = 'I';
            cajBankRubroBancoModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            cajBankRubroBancoModel.fecActualiza     = new Date();

            const respELiminar = await new ConRubroBancoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codRubroBanco,
                cajBankRubroBancoModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('rubro banco'));

            return codRubroBanco;
        } catch (error) {
            throw error;
        }
    }
    
}