import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import BanControlChequeController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { 
    getAllControlChequeValidate, 
    updateEstEmitidoValidate, 
    updateEstEntregadoValidate 
} from "./validations";

const routes                        = Router();
const banControlChequeController    = new BanControlChequeController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllControlChequeValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await banControlChequeController.getAll(req);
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
    '/emitido/:codEmpresa/:codMovBancos',
    desencriptacionMdw,
    validate(updateEstEmitidoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banControlChequeController.updateReversa(req);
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
    '/entregado',
    desencriptacionMdw,
    validate(updateEstEntregadoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banControlChequeController.updateEntregado(req);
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