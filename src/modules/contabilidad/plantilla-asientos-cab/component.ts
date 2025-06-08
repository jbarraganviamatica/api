import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { ConCabPlantillaModel } from '../../../entities/conCabPlantillaModel';
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO } from '../../../globals/seguridad/mensajes';
import ConPlantillaAsientoCabRepository from "./repository";
import { 
    ConAsientoPlantillaCabProcesoInterface, 
    ConAsientoPlantillaGetAllInterface, 
    ConAsientoPlantillaGetAllSinPaginacionInterface
} from "../../../interfaces/financiero/contabilidad/conAsientoPlantillaCab.interface";

export default class ConPlantillaAsientoCabComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conPlantillaAsientoRepository = new ConPlantillaAsientoCabRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );

            const datosListado = await conPlantillaAsientoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conPlantillaAsientoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros           : datosListado,
                totalRegistros      : Number(datosTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros : ConAsientoPlantillaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            estPlantilla
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_cab_plantilla.cod_empresa = ${ codEmpresa }\n`;

        condiciones += campoBusqueda
            ? `AND (con_cab_plantilla.cod_cab_plantilla = '${ campoBusqueda }' OR con_cab_plantilla.descripcion_plantilla LIKE '%${ campoBusqueda }%')\n`
            : '';
        condiciones += estPlantilla ? `AND con_cab_plantilla.est_plantilla = '${ estPlantilla }'\n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getAllSinPaginacion(
        cnx: CnxInterface,
        objFiltros: ConAsientoPlantillaGetAllSinPaginacionInterface
    ){
        const {
            codEmpresa,
            campoBusqueda,
            estPlantilla
        } = objFiltros;

        let condiciones = `WHERE con_cab_plantilla.cod_empresa = ${ codEmpresa }\n`;
        condiciones += campoBusqueda
            ? `AND (con_cab_plantilla.cod_cab_plantilla = '${ campoBusqueda }' OR con_cab_plantilla.descripcion_plantilla LIKE '%${ campoBusqueda }%')\n`
            : '';
        condiciones += estPlantilla ? `AND con_cab_plantilla.est_plantilla = '${ estPlantilla }'\n` : '';

        return new ConPlantillaAsientoCabRepository().getAllSinPaginacion(cnx.cnxConsulta, condiciones);
    }

    getByCodPlantilla(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabPlantilla: number
    ) {
        return new ConPlantillaAsientoCabRepository().getByCodPlantilla(
            cnx.cnxConsulta,
            codEmpresa,
            codCabPlantilla
        );
    }

    getComboPlantilla(cnx: CnxInterface, codEmpresa: number) {
        return new ConPlantillaAsientoCabRepository().getComboPlantilla(cnx.cnxConsulta, codEmpresa);
    }

    async insert(cnx: CnxInterface, payload: ConAsientoPlantillaCabProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_cab_plantilla'
            );

            const conCabPlantillaModel           = payload as unknown as ConCabPlantillaModel;
            conCabPlantillaModel.codCabPlantilla = valParametro;
            conCabPlantillaModel.codUsuarioIng   = global.usuarioSistema.codUsuario;
            conCabPlantillaModel.fecIngreso      = new Date();

            const respIngresar = await new ConPlantillaAsientoCabRepository().insert(cnx.cnxProceso, conCabPlantillaModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('asiento plantilla'));

            return respIngresar.codCabPlantilla;
        } catch (error) {
            throw error; 
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabPlantilla: number,
        payload: ConAsientoPlantillaCabProcesoInterface
    ) {
        try {
            const conCabPlantillaModel              = payload as unknown as ConCabPlantillaModel;
            conCabPlantillaModel.fecActualiza       = new Date();
            conCabPlantillaModel.codUsuarioAct      = global.usuarioSistema.codUsuario;

            const respActualizar = await new ConPlantillaAsientoCabRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCabPlantilla,
                conCabPlantillaModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('asiento detalle'))

            return codCabPlantilla;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabPlantilla: number
    ) {
        try {
            const conCabPlantillaModel          = new ConCabPlantillaModel();
            conCabPlantillaModel.estPlantilla   = 'I';
            conCabPlantillaModel.fecActualiza   = new Date();
            conCabPlantillaModel.codUsuarioAct  = global.usuarioSistema.codUsuario;

            const respEliminar = await new ConPlantillaAsientoCabRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCabPlantilla,
                conCabPlantillaModel
            );

            if(respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('asiento detalle'));

            return codCabPlantilla;
        } catch (error) {
            throw error;
        }
    }
}