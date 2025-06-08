import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizDetalleRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { 
    CumMatrizDetalleProcesoInterface, 
    CumMatrizDetalleUpdateCondInterface 
} from "../../../interfaces/financiero/cumplimiento/cumMatrizDetalle.interface";
import { CumMatrizDetalleModel } from "../../../entities/cumMatrizDetalleModel";

export default class CumMatrizDetalleComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizDetalleRepository().getAllByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    getByCodPaisAndCodCatalogo(
        cnx: CnxInterface,
        codPais: number,
        codCatalogo: number
    ) {
        return new CumMatrizDetalleRepository().getByCodPaisAndCodCatalogo(
            cnx.cnxConsulta,
            codPais,
            codCatalogo
        );
    }

    getMaxSecDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        codSeccion: number,
    ) {
        return new CumMatrizDetalleRepository().getMaxSecDetalle(
            cnx.cnxConsulta,
            codMatriz,
            codSeccion
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizDetalleProcesoInterface) {
        try {
            const cumMatrizDetalleModel = payload as CumMatrizDetalleModel;
            
            const respIngresar = await new CumMatrizDetalleRepository().insert(cnx.cnxProceso, cumMatrizDetalleModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz detalle (${cumMatrizDetalleModel.codMatriz})`));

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
        objCond: CumMatrizDetalleUpdateCondInterface,
        payload: CumMatrizDetalleProcesoInterface) {
        try {
            const cumMatrizDetalleModel = payload as CumMatrizDetalleModel;
            
            const respActualizar = await new CumMatrizDetalleRepository().updateByCods(
                cnx.cnxProceso,
                objCond,
                cumMatrizDetalleModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz detalle'));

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
        objCond: CumMatrizDetalleUpdateCondInterface
    ){
        try {
            
            const resp = await new CumMatrizDetalleRepository().hardDelete(
                cnx.cnxProceso,
                objCond,
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('matriz detalle'));

            return objCond

        } catch (error) {
            throw error;
        }
    }

}