import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumCiudadRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { 
    CumCiudadGetAllInterface, CumCiudadProcesoInterface
} from "../../../interfaces/financiero/cumplimiento/cumCiudad.interface";
import { CumCiudadModel } from "../../../entities/cumCiudadModel";

export default class CumCiudadComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumCiudadRepository = new CumCiudadRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumCiudadRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumCiudadRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumCiudadGetAllInterface,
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
        condiciones += campoBusqueda ? `AND (nombre LIKE UPPER('%${ campoBusqueda }%') 
        OR motivo LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND estado = '${estado}' \n`: '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodCiudad(
        cnx: CnxInterface,
        codCiudad: number
    ) {
        return new CumCiudadRepository().getByCodCiudad(
            cnx.cnxConsulta,
            codCiudad
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumCiudadProcesoInterface) {
        try {
            const cumCiudadModel = payload as CumCiudadModel;
            
            const respIngresar = await new CumCiudadRepository().insert(cnx.cnxProceso, cumCiudadModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`ciudad (${cumCiudadModel.codCiudad})`));

            return {
                codCiudad: respIngresar.codCiudad,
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
        codCiudad: number,
        payload: CumCiudadProcesoInterface) {
        try {
            const cumCiudadModel = payload as CumCiudadModel;
            
            const respActualizar = await new CumCiudadRepository().updateByCodCiudad(
                cnx.cnxProceso,
                codCiudad,
                cumCiudadModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('ciudad'));

            return {
                codCiudad: codCiudad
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

    async deleteByCodCiudad(cnx: CnxInterface, codCiudad: number) {
        try {
            const cumCiudadModel = new CumCiudadModel();
            cumCiudadModel.estado = "I";
            
            const respEliminar = await new CumCiudadRepository().updateByCodCiudad(
                cnx.cnxProceso,
                codCiudad,
                cumCiudadModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('ciudad'));

            return {
                codCiudad: codCiudad
            };
            
        } catch (error) {
            throw error;
        }
    }
    
}