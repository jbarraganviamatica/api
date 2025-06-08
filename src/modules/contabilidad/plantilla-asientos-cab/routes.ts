import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import ConPlantillaAsientoCabController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { 
    deleteAsientoPlantillaValidate, 
    getAllAsientosPlantillaSinPagValidate, 
    getAllAsientosPlantillaValidate, 
    getByCodCabPlantillaValidate, 
    getComboPlantillaValidate, 
    insertAsientoPlantillaValidate, 
    updateAsientoPlantillaValidate 
} from "./validations";

const routes                             = Router();
const conPlantillaAsientoCabController   = new ConPlantillaAsientoCabController();
const respEndpointHelper                 = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAsientosPlantillaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.getAll(req);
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
    '/sin-paginacion',
    validate(getAllAsientosPlantillaSinPagValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await conPlantillaAsientoCabController.getAllSinPaginacion(req);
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
    '/:codEmpresa/:codCabPlantilla',
    desencriptacionMdw,
    validate(getByCodCabPlantillaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.getByCodPlantilla(req);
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
    validate(getComboPlantillaValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.getComboPlantilla(req);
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
    validate(insertAsientoPlantillaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.insert(req);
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
    '/:codEmpresa/:codCabPlantilla',
    desencriptacionMdw,
    validate(updateAsientoPlantillaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.update(req);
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
    '/:codEmpresa/:codCabPlantilla',
    desencriptacionMdw,
    validate(deleteAsientoPlantillaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlantillaAsientoCabController.delete(req);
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