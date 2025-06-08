import { 
    Router,
    Request,
    Response
} from "express";
import ConAsientoContableCabController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    insertAsientoContableValidate, 
    getByCodCabTransaccionValidate, 
    getAllAsientosContablesValidate,
    anularAsientoContableValidate,
    updateGlosaValidate,
    updateAsientoContableValidate,
    getAllByCodTurnoPtvValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                          = Router();
const conAsientoContableCabController = new ConAsientoContableCabController();
const respEndpointHelper              = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAsientosContablesValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.getAll(req);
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
    '/get-all-by-cod-turno-ptv/:codEmpresa/:codTurnoPtv',
    validate(getAllByCodTurnoPtvValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.getAllByCodTurnoPtv(req);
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
    '/:codEmpresa/:codCabTransaccion',
    desencriptacionMdw,
    validate(getByCodCabTransaccionValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.getByCodTransaccion(req);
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
    validate(insertAsientoContableValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.insert(req);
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
    '/',
    desencriptacionMdw,
    validate(updateAsientoContableValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.update(req);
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
    '/anular/:codEmpresa/:codCabTransaccion',
    desencriptacionMdw,
    validate(anularAsientoContableValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.anular(req);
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
    '/actualizar-glosa/:codEmpresa/:codCabTransaccion',
    desencriptacionMdw,
    validate(updateGlosaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableCabController.updateGlosa(req);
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