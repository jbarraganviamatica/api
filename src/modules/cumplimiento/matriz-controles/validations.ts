import { 
    validId, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllByCodMatrizValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz')
    })
};