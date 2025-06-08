import { validId, validNumero, validTextoEmpty } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllEstCuentasContablesValidate = {
    query: Joi.object().keys({
        codEmpresa                  : validId('codEmpresa'),
        estadoMayorizacion          : validTextoEmpty('estadoMayorizacion', 3),
        desde                       : validTextoEmpty('desde', 10),
        hasta                       : validTextoEmpty('hasta', 10),
        ctaDesde                    : validTextoEmpty('ctaDesde', 50),
        ctaHasta                    : validTextoEmpty('ctaHasta', 50),
        codUsuario                  : validId('codUsr'),
        flagAnulados                : validTextoEmpty('flagAnulados', 1)
    })
}