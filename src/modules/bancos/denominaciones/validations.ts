import { validId, validNumero, validTextoEmpty } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllDenominacionesValidate = {
    query: Joi.object().keys({
        codEmpresa                  : validId('codEmpresa'),
        order                       : validTextoEmpty('order', 4),
        orderBy                     : validTextoEmpty('orderBy', 50),
        limit                       : validNumero('limit'),
        offset                      : validNumero('offset')
    })
};