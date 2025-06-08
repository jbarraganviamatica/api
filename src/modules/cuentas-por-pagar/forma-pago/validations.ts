import { validId } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getComboFormaPagoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codModulo : validId('codModulo')
    })
};