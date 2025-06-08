import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { 
    getAllBancoValidate,
    getByCodBancoValidate,
    autocompleteBancoValidate,
    insertBancoValidate,
    updateBancoValidate,
    deleteBancoValidate, 
    cargarExcelPlantillaBancoValidate
} from "./validations";
import SegBancoController from "./controller";
import multer from 'multer';

const routes                        = Router();
const segBancoController            = new SegBancoController();
const respEndpointHelper            = new RespEndpointHelper();

const upload = multer({ dest: 'uploads/' });

routes.get(
    '/',
    validate(getAllBancoValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getAll(req);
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
    '/get-autocomplete/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getAutocomplete(req);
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
    '/get-autocomplete-ctas-bancarias-num-cheque/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getAutocompleteCtasBancariasNumCheque(req);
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
    '/get-autocomplete-maestro-bancos/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getAutocompleteMaestroBancos(req);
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
    '/get-autocomplete-tipos-cuenta/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getAutocompleteTiposCuenta(req);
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
    '/:codEmpresa/:codBanco',
    desencriptacionMdw,
    validate(getByCodBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.getByCodBanco(req);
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
    validate(insertBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.insert(req);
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
    upload.single('archivoPlantillaBanco'),
    validate(cargarExcelPlantillaBancoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.cargarExcel(req);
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

routes.put(
    '/:codEmpresa/:codBanco',
    desencriptacionMdw,
    validate(updateBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.update(req);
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
    '/:codEmpresa/:codBanco', 
    desencriptacionMdw,
    validate(deleteBancoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await segBancoController.delete(req);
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