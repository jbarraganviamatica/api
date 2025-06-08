import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumCatalogoRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumCatalogoModel } from "../../../entities/cumCatalogoModel";
import { 
    CumCatalogoGetAllInterface,
    CumCatalogoProcesoInterface 
} from "../../../interfaces/financiero/fiduciaria/cumCatalogo.interface";
import { SegParametroGeneralControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegParametroGeneralModel } from "../../../entities/segParametroGeneralModel";

export default class CumCatalogoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumCatalogoRepository = new CumCatalogoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumCatalogoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumCatalogoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumCatalogoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            campoBusqueda,
            codCatalogo,
            codTipoCatalogo,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE\n`;
        condiciones += codTipoCatalogo !== 'null' ? `cod_tipo_catalogo = ${codTipoCatalogo} \n`: 'cod_tipo_catalogo is NULL \n';
        condiciones += campoBusqueda ? `AND (descripcion LIKE UPPER('%${ campoBusqueda }%') OR valoracion = '${ campoBusqueda }') \n`: '';
        condiciones += codCatalogo !== 'null' ? `AND cod_catalogo = ${codCatalogo} \n`: '';
        condiciones += estado ? `AND estado = '${estado}' \n`: '';


        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodCatalogo(
        cnx: CnxInterface,
        codCatalogo: number
    ) {
        return new CumCatalogoRepository().getByCodCatalogo(
            cnx.cnxConsulta,
            codCatalogo
        );
    }

    getComboByTipo(
        cnx: CnxInterface,
        codTipoCatalogo: number
    ) {

        const condicion = codTipoCatalogo
            ? `cod_tipo_catalogo = ${codTipoCatalogo}`
            : `cod_tipo_catalogo is null`;

        return new CumCatalogoRepository().getComboByTipo(
            cnx.cnxConsulta,
            condicion
        );
    }

    getCatalogoByDescripcionAndTipo(
        cnx: CnxInterface,
        codTipoCatalogo: number,
        descripcion: string
    ) {

        return new CumCatalogoRepository().getCatalogoByCodTipoAndDescripcion(
            cnx.cnxConsulta,
            codTipoCatalogo,
            descripcion
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumCatalogoProcesoInterface,
        numInvocAntSecuencia: number = 0) {
        try {
            const cumCatalogoModel = payload as CumCatalogoModel;
            const { valParametro }  = await new SegParametroGeneralControllerLib().getSecuenciaByCodParametro(
                cnx,
                SegParametroGeneralModel,
                "cum_sec_catalogo",
                numInvocAntSecuencia
            );
            cumCatalogoModel.codCatalogo = valParametro;
            const respIngresar = await new CumCatalogoRepository().insert(cnx.cnxProceso, cumCatalogoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`catalogo (${cumCatalogoModel.codCatalogo})`));

            return {
                codCatalogo: cumCatalogoModel.codCatalogo,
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
        codCatalogo: number,
        payload: CumCatalogoProcesoInterface) {
        try {
            const cumCatalogoModel = payload as CumCatalogoModel;
            
            const respActualizar = await new CumCatalogoRepository().updateByCodCatalogo(
                cnx.cnxProceso,
                codCatalogo,
                cumCatalogoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('catalogo'));

            return {
                codCatalogo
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

    async deleteByCodCatalogo(cnx: CnxInterface, codCatalogo: number) {
        try {
            const cumCatalogoModel = new CumCatalogoModel();
            cumCatalogoModel.estado = "I";
            
            const respEliminar = await new CumCatalogoRepository().updateByCodCatalogo(
                cnx.cnxProceso,
                codCatalogo,
                cumCatalogoModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('catalogo'));

            return codCatalogo;
            
        } catch (error) {
            throw error;
        }
    }

    async hardDelete(
        cnx: CnxInterface,
        codCatalogo: number,
    ) {
        try {
            const respEliminar = await new CumCatalogoRepository().hardDelete(cnx.cnxProceso, codCatalogo);

            if(respEliminar.affected === 0)
                throw new Error(
                  NO_ELIMINA_REGISTRO(`catalogo (${codCatalogo})`)
                );
                
            return codCatalogo;

        } catch (error) {
            throw error;
        }
    }
    
}