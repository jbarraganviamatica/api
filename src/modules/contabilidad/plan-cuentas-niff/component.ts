import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { ConPlanCuentaNiffGetAllInterface, ConPlanCuentaNiffProcesoInterface } from '../../../interfaces/financiero/contabilidad/conPlanCuentaNiff.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import ConPlanCuentaNiffRepository from './repository';
import { ConPlanCuentaNiffModel } from '../../../entities/conPlanCuentaNiffModel';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class ConPlanCuentaNiffComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: ConPlanCuentaNiffGetAllInterface,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conPlanCuentaNiffRepository = new ConPlanCuentaNiffRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );

            const datosListado = await conPlanCuentaNiffRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await conPlanCuentaNiffRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros           : datosListado,
                totalRegistros      : Number(datosTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros : ConPlanCuentaNiffGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codTipoTablaVarias
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_plan_cuenta_niff.cod_empresa = ${codEmpresa}\n`;

        condiciones += codTipoTablaVarias ? `AND con_plan_cuenta_niff.cod_tipo_tabla_varias = '${ codTipoTablaVarias }'\n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getCombo(cnx: CnxInterface) {
        return new ConPlanCuentaNiffRepository().getCombo(cnx.cnxConsulta);
    }

    getAutocompleteCuentaGrupoNiff(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {

        return new ConPlanCuentaNiffRepository().getAutocompleteCuentaGrupoNiff(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    } 

    async insert(cnx: CnxInterface, payload: ConPlanCuentaNiffProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_cuenta_niff'
            );

            const conPlanCuentaNiffModel            = payload as ConPlanCuentaNiffModel;
            conPlanCuentaNiffModel.codCuentaNiff    = valParametro;
            conPlanCuentaNiffModel.codUsuarioIng    = global.usuarioSistema.codUsuario;
            conPlanCuentaNiffModel.estCuentaNiff    = 'A';
            conPlanCuentaNiffModel.fecIngreso       = new Date();

            const respIngresar = await new ConPlanCuentaNiffRepository().insert(cnx.cnxProceso, conPlanCuentaNiffModel);

            if(!respIngresar)
            throw new Error(NO_INGRESA_REGISTRO('cuenta niff'));

            return respIngresar.codCuentaNiff;

        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCuentaNiff: number, 
        payload: ConPlanCuentaNiffProcesoInterface
    ) {
        try {
            const conPlanCuentaNiffModel            = payload as ConPlanCuentaNiffModel;
            conPlanCuentaNiffModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPlanCuentaNiffModel.fecActualiza     = new Date();

            const respActualizar = await new ConPlanCuentaNiffRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCuentaNiff,
                conPlanCuentaNiffModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cuenta niff'));

            return { codCuentaNiff };
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCuentaNiff: number
    ) {
        try {
            let conPlanCuentaNiffModel              = new ConPlanCuentaNiffModel();
            conPlanCuentaNiffModel.estCuentaNiff    = 'I';
            conPlanCuentaNiffModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPlanCuentaNiffModel.fecActualiza     = new Date();

            const respEliminar = await new ConPlanCuentaNiffRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codCuentaNiff,
                conPlanCuentaNiffModel
            );

            if(respEliminar.affected === 0)
            throw new Error(NO_ELIMINA_REGISTRO('cuenta niff'));

            return { codCuentaNiff };
        } catch (error) {
            throw error;
        }
    }
    
}