import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import FidNegocioRendicionCtaDocRepository from "./repository";

export default class FidNegocioRendicionCtaDocComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    async getByCodNegocio(
        cnx: CnxInterface, 
        codNegocio: number, 
    ) {
        
        return await new FidNegocioRendicionCtaDocRepository().getByCodNegocio(
            cnx.cnxConsulta, 
            codNegocio, 
        );

    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

}