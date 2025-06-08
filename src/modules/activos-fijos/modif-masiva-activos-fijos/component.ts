import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiModifMasivaActivosFijosGetAllInterface,
} from '../../../interfaces/financiero/activos-fijos/afiModifMasivaActivosFijos.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiModifMasivaActivosFijosRepository from './repository';

export default class AfiModifMasivaActivosFijosComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiModifMasivaActivosFijosRepository = new AfiModifMasivaActivosFijosRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiModifMasivaActivosFijosRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await afiModifMasivaActivosFijosRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };

        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiModifMasivaActivosFijosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codGrupoActivo,
            codActivoFijo,
            codTipoActivo,
            descripcion,
            fechaAdquisicion,
            numFactura
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

       
        let condiciones = `WHERE activo_fijo.cod_empresa = ${ codEmpresa }\n`;

        condiciones += fechaAdquisicion ? `AND DATE_FORMAT(activo_fijo.fecha_adq, '%Y-%m-%d') ='${fechaAdquisicion}' \n` :'';
        condiciones += descripcion ? ` AND (activo_fijo.descripcion = '${descripcion}')\n`: '';
        condiciones += numFactura ? ` AND (activo_fijo.factura = '${numFactura}')\n`: '';
        condiciones += codActivoFijo != 'null' ? ` AND (activo_fijo.cod_activo_fijo = ${codActivoFijo})\n`: '';

        condiciones += ` AND (activo_fijo.est_activo_fijo = 'A') \n`;
        condiciones += codTipoActivo != 'null' ? ` AND (grupo_activo.cod_tipo_activo = ${codTipoActivo})\n`: '';
        condiciones += codGrupoActivo != 'null'? `AND ( activo_fijo.cod_grupo_activo = '${codGrupoActivo}') \n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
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