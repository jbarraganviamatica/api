import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import FidNegocioRepository from "./repository";
import { FidNegocioPersonaGetAllInterface } from "../../../interfaces/financiero/fiduciaria/fidNegocio.interface";

export default class FidNegocioComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    async getAllNegocioPersona(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const fidNegocioRepository = new FidNegocioRepository();

            let condiciones = this.buildCondicionesGetAllNegocioPersona(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await fidNegocioRepository.getAllNegocioPersona(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllNegocioPersona(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await fidNegocioRepository.getAllNegocioPersonaCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAllNegocioPersona(
        objFiltros: FidNegocioPersonaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            campoBusqueda,
            numIdentificacion,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        
        condiciones += estado ? `AND fid_negocio.est_negocio = '${estado}' \n` : "";
        condiciones += numIdentificacion ? `AND persona.num_identificacion = '${numIdentificacion}' \n` : "";
        condiciones += campoBusqueda
            ? `AND (UPPER(CONCAT(persona.nombres, ' ', persona.apellidos)) LIKE UPPER('%${campoBusqueda}%') 
                        OR UPPER(persona.nombre_comercial) LIKE UPPER ('%${campoBusqueda}%')
                        OR UPPER(persona.razon_social) LIKE UPPER ('%${campoBusqueda}%'))\n`
            : "";

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async getByCodNegocioEmpresa(
        cnx: CnxInterface, 
        codNegocioEmpresa: number, 
    ) {
        
        return await new FidNegocioRepository().getByCodNegocioEmpresa(
            cnx.cnxConsulta, 
            codNegocioEmpresa, 
        );

    }

    async getByCodNegocio(
        cnx: CnxInterface, 
        codNegocioEmpresa: number, 
    ) {
        return await new FidNegocioRepository().getByCodNegocio(
            cnx.cnxConsulta, 
            codNegocioEmpresa, 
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