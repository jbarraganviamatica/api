import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import ConPlanCuentaNiffController from "./controller";
import { Router, Request, Response } from "express";
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { 
    getAllPlanCuentaNiffValidate, 
    insertPlanCuentaNiffValidate,
    updatePlanCuentaNiffValidate,
    deletePlanCuentaNiffValidate,
    autocompleteByCuentaGrupoPlanCuentaNiffValidate
} from "./validations";

const routes                              = Router();
const conPlanCuentaNiffController           = new ConPlanCuentaNiffController();
const respEndpointHelper                  = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPlanCuentaNiffValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await conPlanCuentaNiffController.getAll(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.get(
    '/get-combo',
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaNiffController.getCombo(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.get(
    '/get-autocomplete-by-cuenta-grupo-niff/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteByCuentaGrupoPlanCuentaNiffValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaNiffController.getAutocompleteCuentaGrupoNiff(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest,
                error
            ); 
        }
    }
);

routes.post(
    '/',
    validate(insertPlanCuentaNiffValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaNiffController.insert(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.put(
    '/:codEmpresa/:codCuentaNiff', 
    desencriptacionMdw,
    validate(updatePlanCuentaNiffValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaNiffController.update(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.delete(
    '/:codEmpresa/:codCuentaNiff',
    desencriptacionMdw,
    validate(deletePlanCuentaNiffValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaNiffController.delete(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

export default routes;