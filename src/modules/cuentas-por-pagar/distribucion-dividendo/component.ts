import { CxpProvDividendoUtilidadCabModel } from "../../../entities/cxpProvDividendoUtilidadCabModel";
import { NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpProvDividendoUtilidadCabGetAllInterface, 
    CxpProvDividendoUtilidadCabProesoInterface 
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpProvDividendoUtilidadCab.interface";
import CxpProvDividendoUtilidadCabRepository from './repository';

export default class CxpProvDividendoUtilidadCabComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpProvDividendoUtilidadCabRepository = new CxpProvDividendoUtilidadCabRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpProvDividendoUtilidadCabRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpProvDividendoUtilidadCabRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpProvDividendoUtilidadCabGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            anio,
            estado
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cod_empresa = ${ codEmpresa }\n`;
        condiciones +=  anio != 'null' ? `AND anio = '${ anio }'\n`:'';
        condiciones +=  estado ? `AND estado = '${ estado }'\n`:'';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByAnio(
        cnx: CnxInterface,
        codEmpresa: number,
        anio: number
    ) {
        return new CxpProvDividendoUtilidadCabRepository().getByAnio(
            cnx.cnxConsulta,
            codEmpresa,
            anio
        );
    }

    getAllDistribucionAccionistaByAnio(
        cnx: CnxInterface,
        codEmpresa: number,
        anio: number
    ) {
        return new CxpProvDividendoUtilidadCabRepository().getAllDistribucionAccionistaByAnio(
            cnx.cnxConsulta,
            codEmpresa,
            anio
        );
    }
    
    async insert(cnx: CnxInterface, payload: CxpProvDividendoUtilidadCabProesoInterface) {
        try {

            const cxpProvDividendoUtilidadCabModel         = payload as CxpProvDividendoUtilidadCabModel;
            cxpProvDividendoUtilidadCabModel.codUsuarioIng = global.usuarioSistema.codUsuario,
            cxpProvDividendoUtilidadCabModel.fecIngreso = new Date();
            
            const respIngresar = await new CxpProvDividendoUtilidadCabRepository().insert(cnx.cnxProceso, cxpProvDividendoUtilidadCabModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('dividendo utilidad'));
                
            return cxpProvDividendoUtilidadCabModel.anio;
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
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}