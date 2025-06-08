import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumAlertaRangoRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { 
    CumAlertaRangoGetAllInterface, CumAlertaRangoProcesoInterface
} from "../../../interfaces/financiero/cumplimiento/cumAlertaRango.interface";
import { CumAlertaRangoModel } from "../../../entities/cumAlertaRangoModel";

export default class CumAlertaRangoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumAlertaRangoRepository = new CumAlertaRangoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumAlertaRangoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumAlertaRangoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumAlertaRangoGetAllInterface,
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
        condiciones += campoBusqueda ? `AND (cum_alerta_rango.nombre LIKE UPPER('%${ campoBusqueda }%') 
        OR cum_alerta_rango.texto LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND cum_alerta_rango.estado = '${estado}' \n`: '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodAlerta(
        cnx: CnxInterface,
        codAlerta: number
    ) {
        return new CumAlertaRangoRepository().getByCodAlerta(
            cnx.cnxConsulta,
            codAlerta
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumAlertaRangoProcesoInterface) {
        try {
            const cumAlertaRangoModel = payload as CumAlertaRangoModel;
            
            const respIngresar = await new CumAlertaRangoRepository().insert(cnx.cnxProceso, cumAlertaRangoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`alerta rango (${cumAlertaRangoModel.codAlerta})`));

            return {
                codAlerta: respIngresar.codAlerta,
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
        codAlerta: number,
        payload: CumAlertaRangoProcesoInterface) {
        try {
            const cumAlertaRangoModel = payload as CumAlertaRangoModel;
            
            const respActualizar = await new CumAlertaRangoRepository().updateByCodAlerta(
                cnx.cnxProceso,
                codAlerta,
                cumAlertaRangoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('alerta'));

            return {
                codAlerta: codAlerta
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

    async deleteByCodAlerta(cnx: CnxInterface, codAlerta: number) {
        try {
            const cumAlertaRangoModel = new CumAlertaRangoModel();
            cumAlertaRangoModel.estado = "I";
            
            const respEliminar = await new CumAlertaRangoRepository().updateByCodAlerta(
                cnx.cnxProceso,
                codAlerta,
                cumAlertaRangoModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('alerta rango'));

            return {
                codAlerta: codAlerta
            };
            
        } catch (error) {
            throw error;
        }
    }
    
}