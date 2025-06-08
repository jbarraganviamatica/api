import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumActividadRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumActividadModel } from "../../../entities/cumActividadModel";
import { 
    CumActividadGetAllInterface, 
    CumActividadProcesoInterface 
} from "../../../interfaces/financiero/fiduciaria/cumActividad.interface";

export default class CumActividadComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumActividadRepository = new CumActividadRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumActividadRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumActividadRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumActividadGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            campoBusqueda,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        condiciones += campoBusqueda ? `AND (descripcion LIKE UPPER('%${ campoBusqueda }%') 
        OR descripcion_combinacion LIKE UPPER('%${ campoBusqueda }%') 
        OR codigo = '${ campoBusqueda }') \n`: '';
        condiciones += estado ? `AND estado = '${estado}' \n`: '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodActividad(
        cnx: CnxInterface,
        codActividad: number
    ) {
        return new CumActividadRepository().getByCodActividad(
            cnx.cnxConsulta,
            codActividad
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumActividadProcesoInterface) {
        try {
            const cumActividadModel = payload as CumActividadModel;
            
            const respIngresar = await new CumActividadRepository().insert(cnx.cnxProceso, cumActividadModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`actividad (${cumActividadModel.codActividad})`));

            return {
                codActividad: respIngresar.codActividad,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number | string, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    async updateSimple(
        cnx: CnxInterface,
        codActividad: number,
        payload: CumActividadProcesoInterface) {
        try {
            const cumActividadModel = payload as CumActividadModel;
            
            const respActualizar = await new CumActividadRepository().updateByCodActividad(
                cnx.cnxProceso,
                codActividad,
                cumActividadModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('actividad'));

            return {
                codActividad
            };
        } catch (error) {
            throw error;
        }
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

    async deleteByCodActividad(cnx: CnxInterface, codActividad: number) {
        try {
            const cumActividadModel = new CumActividadModel();
            cumActividadModel.estado = "I";
            
            const respEliminar = await new CumActividadRepository().updateByCodActividad(
                cnx.cnxProceso,
                codActividad,
                cumActividadModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('actividad'));

            return {
                codActividad
            };
            
        } catch (error) {
            throw error;
        }
    }
    
}