import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import AfiDepreciacionCabRepository from './repository';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { AfiDepreciacionDetProcesoInterface  } from "../../../interfaces/financiero/activos-fijos/afiDepreciacionDet.interface";
import { AfiDetdepreciacionModel } from "../../../entities/afiDetDepreciacionModel";
import { NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";

export default class AfiDepreciacionDetComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    async getAllByCodActivoFijo(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codActivoFijo: number
    ) {
        const invTomaInventarioDetRepository = new AfiDepreciacionCabRepository();
        
        return await invTomaInventarioDetRepository.getAllByCodActivoFijo(
            cnx.cnxConsulta, 
            codEmpresa, 
            codActivoFijo
        );

    }

    async insert(
        cnx: CnxInterface,
        payload: AfiDepreciacionDetProcesoInterface) {
        try {
            const afiDetdepreciacionModel = payload  as AfiDetdepreciacionModel;
        
            const respIngresar = await new AfiDepreciacionCabRepository().insert(cnx.cnxProceso, afiDetdepreciacionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `Det depreciacion (${afiDetdepreciacionModel.codCabDepreciacion})`
                ));

            return {
                codCabDepreciacion: respIngresar.codCabDepreciacion
            };

        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

}