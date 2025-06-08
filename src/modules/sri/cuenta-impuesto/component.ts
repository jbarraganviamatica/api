import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import SriCuentaImpuestoRepository from './repository';
import { SriCuentaImpuestoGetAllInterface, SriCuentaImpuestoIngresarInterface } from "../../../interfaces/financiero/sri/sriCuentaImpuesto.interface";
import { SriCuentaImpuestoModel } from "../../../entities/sriCuentaImpuestoModel";
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";

export default class SriCuentaImpuestoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const sriCuentaImpuestoRepository = new SriCuentaImpuestoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await sriCuentaImpuestoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await sriCuentaImpuestoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SriCuentaImpuestoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE sri_cuenta_impuesto.cod_empresa = ${codEmpresa}\n`;
        condiciones += campoBusqueda ? `AND sri_cuenta_impuesto.descripcion LIKE UPPER('%${ campoBusqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodImpuesto(
        cnx: CnxInterface,
        codEmpresa: number,
        codImpuesto: number
    ) {
        return new SriCuentaImpuestoRepository().getByCodImpuesto(
            cnx.cnxConsulta,
            codEmpresa,
            codImpuesto
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new SriCuentaImpuestoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getComboByTipo(
        cnx: CnxInterface,
        codEmpresa: number,
        tipoImpuesto: string
    ) {
        return new SriCuentaImpuestoRepository().getComboByTipo(
            cnx.cnxConsulta,
            codEmpresa,
            tipoImpuesto
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: SriCuentaImpuestoIngresarInterface) {
        try {
            const sriCuentaImpuestoModel = payload as SriCuentaImpuestoModel;
            const respIngresar = await new SriCuentaImpuestoRepository().insert(cnx.cnxProceso, sriCuentaImpuestoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`Cuenta impuesto (${sriCuentaImpuestoModel.codImpuesto})`));

            return {
                codImpuesto: sriCuentaImpuestoModel.codImpuesto,
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codImpuesto: number,
        payload: SriCuentaImpuestoIngresarInterface) {
        try {
            const sriCuentaImpuestoModel = payload as SriCuentaImpuestoModel;
            
            const respActualizar = await new SriCuentaImpuestoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codImpuesto,
                sriCuentaImpuestoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Cuenta impuesto'));

            return {
                codImpuesto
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
    
}