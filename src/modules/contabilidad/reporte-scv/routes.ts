import { 
    Router,
    Request,
    Response
} from "express";
import ConReporteSCVController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { 
    procesarReporteSCVValidate, 
    cargarExcelReporteSCVValidate, 
    getAllCumplimientoValidate,
    getAllReporteSCVValidate
} from './validations';
import multer from 'multer';

const routes                  = Router();
const conReporteSCVController = new ConReporteSCVController();
const respEndpointHelper      = new RespEndpointHelper();

const upload = multer({ dest: 'uploads/' });

routes.get(
    '/get-all-reporte-scv-by-fec-corte/:fecCorte',
    validate(getAllReporteSCVValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conReporteSCVController.getAllByFecCorte(req);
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

routes.get(
    '/get-all-cumplimiento-by-condiciones/:codEmpresa/:fecCorte',
    validate(getAllCumplimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conReporteSCVController.getAllCumplimientoByCondiciones(req);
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
    '/cargar-excel',
    upload.single('archivoSaldosCuentas'),
    validate(cargarExcelReporteSCVValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conReporteSCVController.cargarExcel(req);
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
    '/procesar',
    desencriptacionMdw,
    validate(procesarReporteSCVValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conReporteSCVController.procesar(req);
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

export default routes;