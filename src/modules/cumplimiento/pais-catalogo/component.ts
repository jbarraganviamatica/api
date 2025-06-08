import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumPaisCatalogoRepository from './repository';
import { NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumPaisCatalogoModel } from "../../../entities/cumPaisCatalogoModel";
import { CumPaisCatalogoProcesoInterface } from "../../../interfaces/financiero/fiduciaria/cumPaisCatalogo.interface";

export default class CumPaisCatalogoComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllSinPaginacion(
        cnx: CnxInterface,
    ) {
        return new CumPaisCatalogoRepository().getAllSinPaginacion(
            cnx.cnxConsulta
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumPaisCatalogoProcesoInterface) {
        try {
            const cumPaisCatalogoModel = payload as CumPaisCatalogoModel;
            const respIngresar = await new CumPaisCatalogoRepository().insert(cnx.cnxProceso, cumPaisCatalogoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`pais catalogo (${cumPaisCatalogoModel.codPais})`));

            return {
                codPais: cumPaisCatalogoModel.codPais,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number | string, payload: any) {
        throw new Error("Method not implemented.");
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
            codPais: number,
            codCatalogo: number,
        ) {
            try {
                const respEliminar = await new CumPaisCatalogoRepository().hardDelete(
                    cnx.cnxProceso, 
                    codPais,
                    codCatalogo
                );
    
                if(respEliminar.affected === 0)
                    throw new Error(NO_ELIMINA_REGISTRO(
                        `pais catalogo (${ codPais } - ${codCatalogo})`
                    ));
                    
                return {
                    codPais,
                    codCatalogo
                }
    
            } catch (error) {
                throw error;
            }
        }
    
    
}