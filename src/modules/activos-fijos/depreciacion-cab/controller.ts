import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiDepreciacionCabComponent from './component';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { 
    AfiDepreciacionCabActInterface, 
    AfiDepreciacionCabGetAllInterface 
} from "../../../interfaces/financiero/activos-fijos/afiDepreciacionCab.interface";

export default class AfiDepreciacionCabController implements ControllerInterface {
     
    /**
     * @description Lista de cab depreciacion por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiDepreciacionCabGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiDepreciacionCabComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
    * @description Actualiza afi cab depreciacion
    * @param req 
    * @returns object
    */
    async anular(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codCabDepreciacion = Number(req.params.codCabDepreciacion);

            const payload : AfiDepreciacionCabActInterface ={
                estado: 'I',
                fecAnulacion: new Date()
            }
            
            await new AfiDepreciacionCabComponent().update(
                cnx,
                codEmpresa,
                codCabDepreciacion,
                payload
            )
                 
            return {
                codCabDepreciacion
            };

        } catch (error) {
            throw error;    
        }
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}