import { Router, Request, Response } from "express";
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import ConPlanCuentaController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { 
    deletePlanCuentaValidate,
    getAllPlanCuentaValidate,
    getByCodPlanCuentaValidate,
    insertPlanCuentaValidate,
    updatePlanCuentaValidate,
    getNextCuentaValidate,
    getByCodCuentaValidate,
    autocompleteCuentasValidate,
    getComboCtaMovimientoValidate,
    getNivelValidate,
    updateNotasValidate,
    cargarExcelPlantillaPlanCuentaValidate,
    getByNroCuentaLargaValidate
} from './validations';
import multer from 'multer';

const routes                  = Router();
const conPlanCuentaController = new ConPlanCuentaController();
const respEndpointHelper      = new RespEndpointHelper();

const upload = multer({ dest: 'uploads/' });

routes.get(
  '/',
  validate(getAllPlanCuentaValidate, {}, {}),
  accessElasticMdw,
  async (req: Request, res: Response) => {
    try {
        const data = await conPlanCuentaController.getAllCuentas(req);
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
    validate(getByCodPlanCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getAutocomplete(req);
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
    '/:codEmpresa/:codCuenta',
    desencriptacionMdw,
    validate(getByCodCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getByCodCuenta(req);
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
    '/get-autocomplete-by-cuenta-movimiento',
    desencriptacionMdw,
    validate(autocompleteCuentasValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getAutocompleteCuentaMovimiento(req);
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
    '/get-autocomplete-by-cuenta-grupo',
    desencriptacionMdw,
    validate(autocompleteCuentasValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getAutocompleteCuentaGrupo(req);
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
    '/get-combo-by-cuenta-movimiento',
    desencriptacionMdw,
    validate(getComboCtaMovimientoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getComboCuentaMovimiento(req);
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
    '/get-next-cuenta-larga/:codEmpresa/:codPadre',
    desencriptacionMdw,
    validate(getNextCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getNextNroCuentaLargaByPadre(req);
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
    '/get-nivel',
    desencriptacionMdw,
    validate(getNivelValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getComboNivel(req);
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
    '/get-by-cod-empresa-and-nro-cuenta-larga/:codEmpresa/:nroCuentaLarga',
    desencriptacionMdw,
    validate(getByNroCuentaLargaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.getByNroCuentaLarga(req);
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
    validate(insertPlanCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.insert(req);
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
    upload.single('archivoPlantillaPlanCuenta'),
    validate(cargarExcelPlantillaPlanCuentaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.cargarExcel(req);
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
    '/:codEmpresa/:codCuenta', 
    desencriptacionMdw,
    validate(updatePlanCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.update(req);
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
    '/update-notas/:codEmpresa/:codUsuario', 
    desencriptacionMdw,
    validate(updateNotasValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.updateNota(req);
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
    '/:codEmpresa/:codCuenta',
    desencriptacionMdw,
    validate(deletePlanCuentaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPlanCuentaController.delete(req);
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