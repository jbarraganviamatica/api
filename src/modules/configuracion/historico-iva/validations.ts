import { validId } from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllByCodImpuestoValidate = {
    params: Joi.object().keys({
        codImpuesto: validId('codImpuesto')
    })
};
