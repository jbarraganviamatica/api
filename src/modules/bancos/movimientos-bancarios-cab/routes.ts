import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import BanMovBancarioCabController from "./controller";
import multer from 'multer';
import { 
    anularMovBancarioValidate,
    busquedaAvanzadaMovBancarioValidate, 
    cargarExcelPlantillaMovBancariosValidate, 
    getByCodMovBancosValidate, 
    insertMovBancarioCabValidate,
    getAllEstadoCuentaValidate,
    getAllDepositosPorAsignarValidate,
    identificarDepositoValidate
} from "./validations";

const routes                      = Router();
const banMovBancarioCabController = new BanMovBancarioCabController();
const respEndpointHelper          = new RespEndpointHelper();

const upload = multer({ dest: 'uploads/' });

routes.get(
    '/',
    validate(busquedaAvanzadaMovBancarioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.getAllAvanzada(req);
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
    '/get-all-estado-cuenta',
    desencriptacionMdw,
    validate(getAllEstadoCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.getAllEstadoCuenta(req);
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
    '/get-all-depositos-por-asignar',
    desencriptacionMdw,
    validate(getAllDepositosPorAsignarValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.getAllDepositosPorAsignar(req);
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
    '/:codEmpresa/:codMovBancos',
    desencriptacionMdw,
    validate(getByCodMovBancosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.getByCodMovBancario(req);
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
    '/cargar-excel',
    upload.single('archivoPlantillaMovBancarios'),
    validate(cargarExcelPlantillaMovBancariosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.cargarExcel(req);
            respEndpointHelper.success(
                req,
                res,
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req,
                res,
                CodigoHttpEnum.BadGateway,
                error
            );
        }
    }
);

routes.post(
    '/',
    desencriptacionMdw,
    validate(insertMovBancarioCabValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.insert(req);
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
    '/identificar-deposito/:codEmpresa/:codMovBancos',
    desencriptacionMdw,
    validate(identificarDepositoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.identificarDeposito(req);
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
    '/anular/:codEmpresa/:codMovBancos',
    desencriptacionMdw,
    validate(anularMovBancarioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banMovBancarioCabController.anular(req);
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