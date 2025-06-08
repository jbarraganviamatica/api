import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { SegBancoGetAllInterface, SegBancoProcesoInterface } from '../../../interfaces/financiero/bancos/segBanco.interface';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegBancoModel } from '../../../entities/segBancoModel';
import SegBancoRepository from "./repository";
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';


export default class SegBancoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const segBancoRepository = new SegBancoRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await segBancoRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await segBancoRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SegBancoGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            estBanco
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE seg_banco.cod_empresa = ${codEmpresa}\n`;
        
        condiciones += campoBusqueda
            ? `AND (seg_banco.cod_banco = '${campoBusqueda}' 
                OR seg_banco.nom_banco LIKE '%${ campoBusqueda }%')\n` 
            : '';
        condiciones += estBanco ? `AND seg_banco.est_banco = '${estBanco}'\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getByCodBanco(
        cnx: CnxInterface,
        codEmpresa: number,        
        codBanco: number
    ) {
        return new SegBancoRepository().getByCodBanco(
            cnx.cnxConsulta,
            codEmpresa,
            codBanco
        );
    }

    getByRuc(
        cnx: CnxInterface,
        codEmpresa: number,        
        rucBanco: string
    ) {
        return new SegBancoRepository().getByRuc(
            cnx.cnxConsulta,
            codEmpresa,
            rucBanco
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new SegBancoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteCtasBancariasNumCheque(
        cnx: CnxInterface,
        codEmpresa: number,
        campoBusqueda: string
    ) {
        return new SegBancoRepository().getAutocompleteCtasBancariasNumCheque(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteMaestroBancos(
        cnx: CnxInterface,
        codEmpresa: number,
        campoBusqueda: string
    ) {
        return new SegBancoRepository().getAutocompleteMaestroBancos(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteTiposCuenta(
        cnx: CnxInterface,
        codEmpresa: number,
        campoBusqueda: string
    ) {
        return new SegBancoRepository().getAutocompleteTiposCuenta(
            cnx.cnxProceso,
            codEmpresa,
            campoBusqueda
        );
    }

    async insert(cnx: CnxInterface, payload: SegBancoProcesoInterface) {
        try {
            
            const segBancoModel               = payload as SegBancoModel;
            segBancoModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            segBancoModel.fecIngreso          = new Date();

            const respInsertar = await new SegBancoRepository().insert(cnx.cnxProceso, segBancoModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('banco'));

            return segBancoModel.codBanco;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codBanco: number,
        payload: SegBancoProcesoInterface
    ) {
        try {
            const segBancoModel             = payload as SegBancoModel;
            segBancoModel.codUsuarioAct     = global.usuarioSistema.codUsuario;
            segBancoModel.fecActualiza      = new Date();

            const respActualizar = await new SegBancoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codBanco,
                segBancoModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('banco'));
            
            return codBanco;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codBanco: number
    ) {
        try {
            const segBancoModel            = new SegBancoModel();
            segBancoModel.estBanco         = 'I';
            segBancoModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            segBancoModel.fecActualiza     = new Date();

            const respELiminar = await new SegBancoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codBanco,
                segBancoModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('banco'));

            return codBanco;
        } catch (error) {
            throw error;
        }
    }
    
}