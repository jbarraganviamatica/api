import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { 
    anularTransferenciaInterValidate,
    getAllTransferenciaInterValidate,
    getByCodTransferenciaInterValidate,
    insertTransferenciaInterValidate,
} from "./validations";
import ConTransferenciasInterController from "./controller";

const routes                            = Router();
const conTransferenciasInterController  = new ConTransferenciasInterController();
const respEndpointHelper                = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllTransferenciaInterValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await conTransferenciasInterController.getAll(req);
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
    '/:codEmpresa/:codTransferencia',
    desencriptacionMdw,
    validate(getByCodTransferenciaInterValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conTransferenciasInterController.getByCodTransferenciaInter(req);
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
    desencriptacionMdw,
    validate(insertTransferenciaInterValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conTransferenciasInterController.insert(req);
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
    '/:codEmpresa/:codTransferencia',
    desencriptacionMdw,
    validate(anularTransferenciaInterValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conTransferenciasInterController.anular(req);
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