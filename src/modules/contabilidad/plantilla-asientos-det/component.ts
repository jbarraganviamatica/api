import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConDetPlantillaModel } from '../../../entities/conDetPlantillaModel';
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import ConAsientoPlantillaDetRepository from "./repository";
import { 
    ConAsientoPlantillaDetClavesInterface, 
    ConAsientoPlantillaDetGetAllInterface, 
    ConAsientoPlantillaDetProcesoInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoPlantillaDet.interface';

export default class ConAsientoPlantillaDetComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conAsientoPlantillaDetRepository = new ConAsientoPlantillaDetRepository();

            let condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            true
            );
            
            const datosListado = await conAsientoPlantillaDetRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conAsientoPlantillaDetRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConAsientoPlantillaDetGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const { codEmpresa, codCabPlantilla } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_det_plantilla.cod_empresa = ${ codEmpresa }\n`;
        condiciones += `AND con_det_plantilla.cod_cab_plantilla = '${ codCabPlantilla }'\n`;

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getMaxCodByCodCabPlantilla(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabPlantilla: number
    ) {
        return new ConAsientoPlantillaDetRepository().getMaxCodByCodCabPlantilla(
            cnx.cnxConsulta,
            codEmpresa,
            codCabPlantilla
        );
    }
    
    async insert(cnx: CnxInterface, payload: ConAsientoPlantillaDetProcesoInterface) {
        try {
            const conDetPlantillaModel = payload as ConDetPlantillaModel;

            const respIngresar = await new ConAsientoPlantillaDetRepository().insert(cnx.cnxProceso, conDetPlantillaModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `detalle plantilla (${conDetPlantillaModel.secDetPlantilla})`
                ));
            return conDetPlantillaModel.codCabPlantilla;
        } catch (error) {
            throw error;
        }
    }
    
    update(
        cnx: CnxInterface,
        codEmpresa: number,
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }

    async updateByCods(
        cnx: CnxInterface,
        objCondiciones: ConAsientoPlantillaDetClavesInterface,
        payload: ConAsientoPlantillaDetProcesoInterface
    ) {
        try {
            const conDetPlantillaModel = payload as ConDetPlantillaModel;

            const respActualizar = await new ConAsientoPlantillaDetRepository().updateByCods(
                cnx.cnxProceso,
                objCondiciones,
                conDetPlantillaModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `asiento plantilla (${conDetPlantillaModel.secDetPlantilla})`
                ));
                
            return objCondiciones.codCabPlantilla;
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

    async hardDelete(cnx: CnxInterface, objCondiciones: ConAsientoPlantillaDetClavesInterface) {
        try {
            const respEliminar = await new ConAsientoPlantillaDetRepository().hardDelete(
                cnx.cnxProceso,
                objCondiciones
            );

            if(respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO(
                    `asiento det (${objCondiciones.secDetPlantilla})`
                ));
            return objCondiciones.codCabPlantilla;
        } catch (error) {
            throw error;
        }
    }
}