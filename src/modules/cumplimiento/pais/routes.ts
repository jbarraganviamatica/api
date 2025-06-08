import { 
    Router,
    Request,
    Response 
} from "express";
import CumSeccionCatalogoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumSeccionCatalogoController = new CumSeccionCatalogoController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/get-combo',
    desencriptacionMdw,
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumSeccionCatalogoController.getCombo(req);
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