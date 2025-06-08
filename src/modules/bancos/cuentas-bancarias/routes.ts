import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import BanCuentasBancariasController from "./controller";
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { 
    autocompleteCtaBancariaValidate,
    cargarExcelPlantillaCtaBancariaValidate,
    getAllCtaBancariaValidate, 
    getByCodCtaValidate, 
    getComboByCodEmpresaValidate,
    insertCtaBancariaValidate,
    updateCtaBancariaValidate
} from "./validations";
import multer from 'multer';

const routes                            = Router();
const banCuentasBancariasController     = new BanCuentasBancariasController();
const respEndpointHelper                = new RespEndpointHelper();

const upload = multer({ dest: 'uploads/' });

routes.get(
    '/',
    validate(getAllCtaBancariaValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.getAll(req);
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
    '/get-combo-tipo-cuenta/:codTabla',
    desencriptacionMdw,
    validate(getComboByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.getComboTipoCuenta(req);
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
)

routes.get(
    '/:codEmpresa/:codMaestroBancos',
    desencriptacionMdw,
    validate(getByCodCtaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.getByCodMaestroBancos(req);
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
    validate(autocompleteCtaBancariaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.getAutocomplete(req);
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
    '/get-autocomplete-tipo-cta-corriente/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteCtaBancariaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.getAutocompleteTipoCtaCorriente(req);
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
    validate(insertCtaBancariaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.insert(req);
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
    upload.single('archivoPlantillaCtaBancaria'),
    validate(cargarExcelPlantillaCtaBancariaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.cargarExcel(req);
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
    '/:codEmpresa/:codMaestroBancos',
    desencriptacionMdw,
    validate(updateCtaBancariaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banCuentasBancariasController.update(req);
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