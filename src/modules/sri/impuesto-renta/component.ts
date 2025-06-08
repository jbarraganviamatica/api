import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { SriImpuestoRentaGetAllInterface,SriImpuestoRentaIngresarInterface } from '../../../interfaces/financiero/sri/sriImpuestoRenta.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import SriImpuestoRentaRepository from './repository';
import { SriImpuestoRentaModel } from "../../../entities/sriImpuestoRentaModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';


export default class SriImpuestoRentaComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const sriImpuestoRentaRepository = new SriImpuestoRentaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await sriImpuestoRentaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await sriImpuestoRentaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SriImpuestoRentaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            periodo
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = periodo != 'null' ? `WHERE periodo = ${ periodo }\n` : '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }
    
    getByPeriodo(
        cnx: CnxInterface,
        periodo: number,
    ) {
        return new SriImpuestoRentaRepository().getByPeriodo(
            cnx.cnxConsulta,
            periodo,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: SriImpuestoRentaIngresarInterface) {
        try {
            const sriImpuestoRentaModel = payload as SriImpuestoRentaModel;
           
            const respIngresar = await new SriImpuestoRentaRepository().insert(cnx.cnxProceso, sriImpuestoRentaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `Impuesto Renta (${sriImpuestoRentaModel.periodo})`
                ));

            return {
                periodo: respIngresar.periodo
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        periodo: number,
        codEmpresa: number | null,
        payload: SriImpuestoRentaIngresarInterface) {
        try {
            const sriImpuestoRentaModel = payload as SriImpuestoRentaModel;
            
            const respActualizar = await new SriImpuestoRentaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                periodo,
                sriImpuestoRentaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Impuesto renta'));

            return {
                periodo
            };
        } catch (error) {
            throw error;
        }
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

    async hardDelete(cnx: CnxInterface, periodo: number){
        try {
           
            const respActualizar = await new SriImpuestoRentaRepository().hardDelete(
                cnx.cnxProceso,
                periodo,
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('Impuesto renta'));

            return {
                periodo
            };

        } catch (error) {
            throw error;
        }
    }
    
}