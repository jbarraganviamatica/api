import { 
    validId, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getByCodNegocioFiduciarioValidate = {
    params: Joi.object().keys({
        codNegocioEmpresa: validId('codNegocioEmpresa')
    })
};
