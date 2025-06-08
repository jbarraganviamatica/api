import { Router, Request, Response } from "express";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import BanMovBancarioDetController from "./controller";
import { getAllMovBancariosDetValidate } from "./validations";

const routes                            = Router();
const banMovBancarioDetController       = new BanMovBancarioDetController();
const respEndpointHelper                = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllMovBancariosDetValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioDetController.getAll(req);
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