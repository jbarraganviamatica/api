import { 
    validId, 
    validFechaDesde, 
    validFechaHasta, 
    validTextoEmpty, 
    validNumero, 
    validNumeroNull, 
    validNumeroTextoNoEmptyMinMax,
    validTextoNoEmpty
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllReimpresionChequesValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codBanco         : validId('codBanco'),
        nroCuentaBancaria: validNumeroTextoNoEmptyMinMax('nroCuentaBancaria', 1, 15),
        nroCheque        : validNumeroNull('nroCheque'),
        fecDesde         : validFechaDesde('fecDesde'),
        fecHasta         : validFechaHasta('fecHasta', 'fecDesde'),
        orderBy          : validTextoEmpty('orderBy', 50),
        order            : validTextoEmpty('order', 4),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

export const getAllReimpresionChequesByCodMovBancosValidate = {
    query: Joi.object().keys({
        codEmpresa  : validId('codEmpresa'),
        codMovBancos: validTextoNoEmpty('codMovBancos', 255)
    })
};

export const getAllReimpresionChequesXlsByCodMovBancosValidate = {
    query: Joi.object().keys({
        codEmpresa  : validId('codEmpresa'),
        codMovBancos: validNumeroTextoNoEmptyMinMax('codMovBancos', 1, 18)
    })
};