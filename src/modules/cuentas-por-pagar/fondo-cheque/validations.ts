import { validId, validTextoNoEmptyMinMax } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getByReferenciaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        referencia: validTextoNoEmptyMinMax('referencia', 1, 100)
    })
};