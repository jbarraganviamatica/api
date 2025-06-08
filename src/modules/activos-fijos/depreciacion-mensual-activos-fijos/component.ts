import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiDepreciacionMensualActivosFijosGetAllInterface,
} from '../../../interfaces/financiero/activos-fijos/afiDepreciacionMensualActivosFijos.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiDepreciacionMensualActivosFijosRepository from './repository';

export default class AfiDepreciacionMensualActivosFijosComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiDepreciacionMensualActivosFijosRepository = new AfiDepreciacionMensualActivosFijosRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiDepreciacionMensualActivosFijosRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            
            let registros = datosListado

            const [ datosTotalRegistros ] = await afiDepreciacionMensualActivosFijosRepository.getAllCount(cnx.cnxConsulta, condiciones);
           
            if(objFiltros.depreciacionPosterior == 'S'){
                const res = [];
                for(const activo of datosListado){
    
                    const anio = new Date(activo.fechaUltimaDepreciacion).getFullYear();
                    const mes = new Date(activo.fechaUltimaDepreciacion).getMonth() + 2;
                    
                    let diasDepreciacion = Number(new Date(anio, mes, 0).getDate());
                  
                    const devMensual = Number(((activo.valorDepMensual * diasDepreciacion ) / 31).toFixed(4));
                    const totalDepreciacion = (devMensual + activo.depreciacionAcumulada).toFixed(4)
                    const valorLibros = Number((activo.valorActivo - totalDepreciacion).toFixed(4));
                    
                    const aux = {
                        ...activo,
                        depAcumuladaPosterior: totalDepreciacion,
                        valorResidualPosterior: valorLibros
                    }
                    res.push(aux)
                }
                registros = res;
            }

            return {
                registros,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };

        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiDepreciacionMensualActivosFijosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codGrupoActivo,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE activo_fijo.cod_empresa = ${ codEmpresa }\n`;

        condiciones += ` AND DATE(activo_fijo.fecha_ult_depreciacion) BETWEEN '${fecDesde} '
        AND '${fecHasta}'\n`;
        condiciones += ` AND (activo_fijo.est_activo_fijo = 'A') \n`;
        condiciones += ` AND (grupo_activo.cod_tipo_activo = '1.000')\n`;
        condiciones += ` AND ( activo_fijo.valor_residual > 0) \n`;
        condiciones += codGrupoActivo != 'null' ?` AND ( activo_fijo.cod_grupo_activo = '${codGrupoActivo}') \n`: '';
        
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