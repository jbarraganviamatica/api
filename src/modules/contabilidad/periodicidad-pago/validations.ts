import { Joi } from "express-validation";
import { validId } from "@viamatica/mv3-lib-back-validaciones";

export const getComboPeriodicidadValidate = {
    query: Joi.object().keys({  
        codEmpresa: validId('codEmpresa')
    })
};