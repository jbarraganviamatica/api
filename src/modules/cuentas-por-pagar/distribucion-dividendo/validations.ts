import { 
    validId, 
    validTextoEmpty, 
    validNumero, 
    validOpciones,
    validNumeroNull,
    customValidDecimal12Ent2Dec,
    validFechaNoNull,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllDistribucionDividendoValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        anio              : validNumeroNull('anio'),
        estado            : validOpciones('estado', ['A', 'P', ''], 'A(Pendiente), P(Procesado) o vacío'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getByAnioValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        anio         : validNumero('anio')
    })
};

export const insertDistribucionDividendoValidate = {
    body: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        estado              : validOpciones('estado', ['A', 'P'], 'A(Pendiente), P(Procesado)'),
        anio                : validNumeroNull('anio'),
        capitalSocial       : customValidDecimal12Ent2Dec('capitalSocial'),
        utilidadDistribuir  : customValidDecimal12Ent2Dec('utilidadDistribuir'),
        fecEmision          : validFechaNoNull('fecEmision')
    })
};