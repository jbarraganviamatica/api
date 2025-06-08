import { Router, Request, Response } from 'express';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getComboTipoSustentoByCodEmpresaValidate } from './validations';
import SriTipoSustentoController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';

const routes                       = Router();
const sriTipoSustentoController    = new SriTipoSustentoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-combo-by-cod-empresa/:codEmpresa',
    desencriptacionMdw,
    validate(getComboTipoSustentoByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriTipoSustentoController.getCombo(req);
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