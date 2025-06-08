import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizProveedorDetalleRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizProveedorDetalleModel } from "../../../entities/cumMatrizProveedorDetalleModel";
import { 
    CumMatrizProveedorDetalleProcesoInterface, 
    CumMatrizProveedorDetalleUpdateCondInterface 
} from "../../../interfaces/financiero/cumplimiento/cumMatrizProveedorDetalle.interface";

export default class CumMatrizProveedorDetalleComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizProveedorDetalleRepository().getAllByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    getMaxSecDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        codSeccion: number,
    ) {
        return new CumMatrizProveedorDetalleRepository().getMaxSecDetalle(
            cnx.cnxConsulta,
            codMatriz,
            codSeccion
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizProveedorDetalleProcesoInterface) {
        try {
            const cumMatrizProveedorDetalleModel = payload as CumMatrizProveedorDetalleModel;
            
            const respIngresar = await new CumMatrizProveedorDetalleRepository().insert(cnx.cnxProceso, cumMatrizProveedorDetalleModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz proveedor detalle (${cumMatrizProveedorDetalleModel.codMatriz})`));

            return {
                secDetalle: respIngresar.secDetalle
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }

    async updateByCods(
        cnx: CnxInterface,
        objCond: CumMatrizProveedorDetalleUpdateCondInterface,
        payload: CumMatrizProveedorDetalleProcesoInterface) {
        try {
            const cumMatrizProveedorDetalleModel = payload as CumMatrizProveedorDetalleModel;
            
            const respActualizar = await new CumMatrizProveedorDetalleRepository().updateByCods(
                cnx.cnxProceso,
                objCond,
                cumMatrizProveedorDetalleModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz proveedor detalle'));

            return objCond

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

    async hardDelete(
        cnx: CnxInterface, 
        objCond: CumMatrizProveedorDetalleUpdateCondInterface
    ){
        try {
            
            const resp = await new CumMatrizProveedorDetalleRepository().hardDelete(
                cnx.cnxProceso,
                objCond,
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('matriz proveedor detalle'));

            return objCond

        } catch (error) {
            throw error;
        }
    }

}