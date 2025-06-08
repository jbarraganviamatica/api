import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO } from '../../../globals/seguridad/mensajes';
import ConPeriodoContableRepository from './repository';
import { ConPeriodoContableGetAllInterface, ConPeriodoContableProcesoInterface } from "../../../interfaces/financiero/contabilidad/conPeriodoContable.interface";
import { ConPeriodoContableModel } from '../../../entities/conPeriodoContableModel';

export default class ConPeriodoContableComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conPeriodoContableRepository = new ConPeriodoContableRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await conPeriodoContableRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await conPeriodoContableRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConPeriodoContableGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_periodo_contable.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += campoBusqueda
            ? `AND (con_periodo_contable.cod_sec_periodo = '${ campoBusqueda }' 
                OR con_periodo_contable.fec_ini_periodo LIKE '%${ campoBusqueda }%' 
                OR con_periodo_contable.fec_fin_periodo LIKE '%${ campoBusqueda }%' 
                OR con_periodo_contable.est_periodo = '${ campoBusqueda }')\n` 
            : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getByCod(
        cnx: CnxInterface,
        codEmpresa: number,        
        codSecPeriodo: number
    ) {
        return new ConPeriodoContableRepository().getByCod(
            cnx.cnxConsulta,
            codEmpresa,
            codSecPeriodo
        );
    }

    getPeriodoActual(
        cnx: CnxInterface,
        codEmpresa: number,        
    ) {
        return new ConPeriodoContableRepository().getPeriodoActual(
            cnx.cnxConsulta,
            codEmpresa,
        );
    }

    getMaxPeriodo(
        cnx: CnxInterface,
        codEmpresa: number,        
    ) {
        return new ConPeriodoContableRepository().getMaxPeriodo(
            cnx.cnxConsulta,
            codEmpresa,
        );
    }

    getAllPeriodosByFecInicio(
        cnx: CnxInterface,
        codEmpresa: number,    
        fecInicio: string,     
    ) {
        return new ConPeriodoContableRepository().getAllPeriodosByFecInicio(
            cnx.cnxConsulta,
            codEmpresa,
            fecInicio
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new ConPeriodoContableRepository().getCombo(cnx.cnxConsulta, codEmpresa);
    }

    async insert(cnx: CnxInterface, payload: ConPeriodoContableProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_sec_periodo'
            );

            const conPeriodoContableModel               = payload as ConPeriodoContableModel;
            conPeriodoContableModel.codSecPeriodo       = valParametro;
            conPeriodoContableModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            conPeriodoContableModel.estPeriodo          = 'A';
            conPeriodoContableModel.fecIngreso          = new Date();

            const respInsertar = await new ConPeriodoContableRepository().insert(cnx.cnxProceso, conPeriodoContableModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('periodo contable'));

            return respInsertar.codSecPeriodo;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codSecPeriodo: number,
        payload: ConPeriodoContableProcesoInterface
    ) {
        try {
            const conPeriodoContableModel            = payload as ConPeriodoContableModel;
            conPeriodoContableModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPeriodoContableModel.fecActualiza     = new Date();

            const respActualizar = await new ConPeriodoContableRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codSecPeriodo,
                conPeriodoContableModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('periodo contable'));
            
            return codSecPeriodo;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codSecPeriodo: number
    ) {
        try {
            let conPeriodoContableModel                 = new ConPeriodoContableModel();
            conPeriodoContableModel.estPeriodo          = 'C';
            conPeriodoContableModel.codUsuarioAct        = global.usuarioSistema.codUsuario;
            conPeriodoContableModel.fecActualiza         = new Date();

            const respELiminar = await new ConPeriodoContableRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codSecPeriodo,
                conPeriodoContableModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('periodo contable'));

            return codSecPeriodo;
        } catch (error) {
            throw error;
        }
    }

    async aperturarPeriodo(
        cnx: CnxInterface,
        codEmpresa: number,
        codSecPeriodo: number,
        payload: ConPeriodoContableProcesoInterface
    ) {
        try {
            const conPeriodoContableModel            = payload as ConPeriodoContableModel;
            conPeriodoContableModel.estPeriodo       = 'A';
            conPeriodoContableModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPeriodoContableModel.fecActualiza     = new Date();

            const respActualizar = await new ConPeriodoContableRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codSecPeriodo,
                conPeriodoContableModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('periodo contable'));
            
            return codSecPeriodo;
        } catch (error) {
            throw error;
        }
    }

    async cerrarPeriodo(
        cnx: CnxInterface,
        codEmpresa: number,
        codSecPeriodo: number,
        payload: ConPeriodoContableProcesoInterface
    ) {
        try {
            const conPeriodoContableModel            = payload as ConPeriodoContableModel;
            conPeriodoContableModel.estPeriodo       = 'C';
            conPeriodoContableModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPeriodoContableModel.fecActualiza     = new Date();

            const respActualizar = await new ConPeriodoContableRepository().updateCerrar(
                cnx.cnxProceso,
                codEmpresa,
                codSecPeriodo,
                conPeriodoContableModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('periodo contable'));
            
            return codSecPeriodo;
        } catch (error) {
            throw error;
        }
    }
}