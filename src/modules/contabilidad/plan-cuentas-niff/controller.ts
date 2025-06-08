import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConPlanCuentaNiffGetAllInterface, ConPlanCuentaNiffProcesoInterface } from '../../../interfaces/financiero/contabilidad/conPlanCuentaNiff.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import ConPlanCuentaNiffComponent from './component';
import { EntityManager } from 'typeorm';

export default class ConPlanCuentaNiffController implements ControllerInterface {

    /**
     * @description Listar cuentas niff
     * @param req 
     * @returns ConPlanCuentaNiffModel
    */                      
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConPlanCuentaNiffGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConPlanCuentaNiffComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
            
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Listar tipos de plan de cuenta para combo
    * @param req
    * @returns ConPlanCuentaNiffModel
    */
    getCombo(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        return new ConPlanCuentaNiffComponent().getCombo(cnx);
    }

    /**
     * @description Autocomplete plan de cuenta niff por cuenta grupo
     * @param req 
     * @returns ConPlanCuentaNiffModel
    */
    async getAutocompleteCuentaGrupoNiff(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);
        
            return new ConPlanCuentaNiffComponent().getAutocompleteCuentaGrupoNiff(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingresar cuenta niff
     * @param req 
     * @returns codCuentaNiff
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            const cnxTran : CnxInterface = {
                cnxConsulta: cnx.cnxConsulta,
                cnxProceso: conn
            };

            const payload        = req.body as ConPlanCuentaNiffProcesoInterface;
            const codCuentaNiff  = await new ConPlanCuentaNiffComponent().insert(cnxTran, payload);

            return {
                codCuentaNiff
            };
        });
    }

    /**
     * @description Actualizar plan de cuenta niff
     * @param req 
     * @returns codCuentaNiff
    */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codCuentaNiff     = Number(req.params.codCuentaNiff);
        const payload           = req.body as ConPlanCuentaNiffProcesoInterface;

        return new ConPlanCuentaNiffComponent().update(
            cnx,
            codEmpresa,
            codCuentaNiff,
            payload
        );
    }

    /**
     * @description Eliminar plan de cuenta niff (forma logica) 
     * @param req 
     * @returns codCuentaNiff
    */
     delete(req: Request) {
        const cnx: CnxInterface     = req.conn;
        const codEmpresa            = Number(req.params.codEmpresa);
        const codCuentaNiff         = Number(req.params.codCuentaNiff);

        return new ConPlanCuentaNiffComponent().delete(
            cnx,
            codEmpresa,
            codCuentaNiff
        );
    }
    
}