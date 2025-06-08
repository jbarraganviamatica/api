import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumSeccionCatalogoRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumSeccionCatalogoModel } from "../../../entities/cumSeccionCatalogoModel";
import { CumSeccionCatalogoProcesoInterface } from "../../../interfaces/financiero/fiduciaria/cumSeccionCatalogo.interface";

export default class CumSeccionCatalogoComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodSeccion(
        cnx: CnxInterface,
        codSeccion: number
    ) {
        return new CumSeccionCatalogoRepository().getAllByCodSeccion(
            cnx.cnxConsulta,
            codSeccion
        );
    }

    getBySecSeccionCatalogo(
        cnx: CnxInterface,
        secSeccionCatalogo: number
    ) {
        return new CumSeccionCatalogoRepository().getBySecSeccionCatalogo(
            cnx.cnxConsulta,
            secSeccionCatalogo
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumSeccionCatalogoProcesoInterface) {
        try {
            const cumSeccionCatalogoModel = payload as CumSeccionCatalogoModel;
            const respIngresar = await new CumSeccionCatalogoRepository().insert(cnx.cnxProceso, cumSeccionCatalogoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`seccion catalogo (${cumSeccionCatalogoModel.codCatalogo})`));

            return {
                codCatalogo: cumSeccionCatalogoModel.codCatalogo,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number | string, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    async updateBySeccionCatalogo(
        cnx: CnxInterface,
        secSeccionCatalogo: number,
        payload: CumSeccionCatalogoProcesoInterface) {
        try {
            const cumSeccionCatalogoModel = payload as CumSeccionCatalogoModel;
            
            const respActualizar = await new CumSeccionCatalogoRepository().updateBySeccionCatalogo(
                cnx.cnxProceso,
                secSeccionCatalogo,
                cumSeccionCatalogoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('seccion catalogo'));

            return {
                secSeccionCatalogo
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

    async hardDelete(
        cnx: CnxInterface,
        secSeccionCatalogo: number,
    ) {
        try {
            const respEliminar = await new CumSeccionCatalogoRepository().hardDelete(cnx.cnxProceso, secSeccionCatalogo);

            if(respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO(
                    `seccion catalogo (${ secSeccionCatalogo })`
                ));
                
            return secSeccionCatalogo;

        } catch (error) {
            throw error;
        }
    }

}