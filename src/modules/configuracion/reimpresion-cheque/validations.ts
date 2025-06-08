import { 
    customValidDecimal11Ent4Dec, 
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validIdNull, 
    validNumero, 
    validNumeroTextoEmptyMinMax, 
    validNumeroTextoNoEmptyMinMax, 
    validOpciones, 
    validTextoEmpty, 
    validTextoNoEmptyMinMax 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllConfReimpresionChequeValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codBanco         : validIdNull('codBanco'),
        nroCuentaBancaria: validNumeroTextoEmptyMinMax('nroCuentaBancaria', 0, 15),
        fecDesde         : validFechaDesde('fecDesde'),
        fecHasta         : validFechaHasta('fecHasta', 'fecDesde'),
        estado           : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
        orderBy          : validTextoEmpty('orderBy', 50),
        order            : validTextoEmpty('order', 4),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

const confReimpresionCheque = {
    codBanco                   : validId('codBanco'),
    nroCuentaBancaria          : validNumeroTextoNoEmptyMinMax('nroCuentaBancaria', 1, 15),
    codFont1                   : validId('codFont1'),
    fontSize                   : validNumero('fontSize'),
    estado                     : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    widthDoc                   : customValidDecimal11Ent4Dec('widthDoc'),
    heightDoc                  : customValidDecimal11Ent4Dec('heightDoc'),
    coordenadaXYNomBeneficiario: validTextoNoEmptyMinMax('coordenadaXYNomBeneficiario', 3, 100),
    coordenadaXYValorMovimiento: validTextoNoEmptyMinMax('coordenadaXYValorMovimiento', 3, 100),
    coordenadaXYValorTexto     : validTextoNoEmptyMinMax('coordenadaXYValorTexto', 3, 100),
    coordenadaXYFecMovimiento  : validTextoNoEmptyMinMax('coordenadaXYFecMovimiento', 3, 100),
};

export const getByCodConfigReimpresionChequeValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codConfigReporte: validId('codConfigReporte')
    })
}

export const insertConfReimpresionChequeValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        ...confReimpresionCheque
    })
};

export const updateConfReimpresionChequeValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codConfigReporte: validId('codConfigReporte')
    }),

    body: Joi.object().keys({
        ...confReimpresionCheque
    })
};

export const deleteConfReimpresionChequeValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codConfigReporte: validId('codConfigReporte')
    })
};