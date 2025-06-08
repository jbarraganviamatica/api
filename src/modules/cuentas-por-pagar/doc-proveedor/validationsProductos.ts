import { 
    validId, 
    customValidDecimal11Ent4Dec, 
    validOpciones, 
    validIdNull,
    customValidDecimal12Ent2Dec, 
    customValidPorcentaje, 
    validFechaNull
} from "@viamatica/mv3-lib-back-validaciones"
import { Joi } from "express-validation";
import { validTextoEmpty } from '@viamatica/mv3-lib-back-validaciones';

const detalle = {
    codProducto   : validId('codProducto'),
    cantSolicitada: customValidDecimal11Ent4Dec('cantSolicitada'),
    costoProd     : customValidDecimal11Ent4Dec('costoProd'),
    ice           : customValidDecimal11Ent4Dec('ice'),
    irbpnr        : customValidDecimal12Ent2Dec('irbpnr'),
    porcDescuento : customValidPorcentaje('porcDescuento'),
    valDescuento  : customValidDecimal11Ent4Dec('valDescuento'),    
    estIva        : validOpciones('estIva', ['S', 'N'], 'S(Si) o N(No)'),
    aplicaLote    : validOpciones('aplicaLote', ['S', 'N'], 'S(Si) o N(No)'), 
    numLote       : validTextoEmpty('numLote', 20),
    fecCaducidad  : validFechaNull('fecCaducidad'),
    codUbicacion  : validIdNull('codUbicacion')
};

const totales = {
    valIce   : customValidDecimal12Ent2Dec('valIce'), 
    subtotal : customValidDecimal12Ent2Dec('subtotal'),
    valIrbpnr: customValidDecimal12Ent2Dec('valIrbpnr'),
    valorIva : customValidDecimal12Ent2Dec('valorIva'),
    total    : customValidDecimal12Ent2Dec('total'),
};

export const productos = {
    detalle: Joi.array().items(detalle)
        .required().messages({
            'any.required' : `"detalle" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObj(errors);
        }),

    totales: Joi.object().keys({
            ...totales
        }).required().messages({
            'any.required' : `"totales" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObj(errors);
        })
};

export const validarErroresArrObj = (arrErrors: any) => {
    arrErrors.forEach((err: any) => {
        switch (err.code) {
            case 'array.base':
            case 'array.includesRequiredUnknowns':
                err.message = `"${ err.local.label }" debe ser un array de números`;
                break;
            case 'any.required':
                err.message = `"${ err.local.label }" es requerido`;
                break;
            case 'number.base':
                err.message = `"${ err.local.label }" debe ser número`;
                break;
            case 'number.min':
                err.message = `"${ err.local.label }" debe ser mayor o igual a ${ err.local.limit }`;
                break;
            case 'number.max':
                err.message = `"${ err.local.label }" debe ser menor o igual a ${ err.local.limit }`;
                break;
            case 'string.empty':
                err.message = `"${ err.local.label }" debe contener información`;
                break;
            case 'string.base':
                err.message = `"${ err.local.label }" debe ser texto`;
                break;
            case 'string.min':
                err.message = `"${ err.local.label }" debe ser mayor o igual a ${ err.local.limit } caracteres`;
                break;
            case 'string.max':
                err.message = `"${ err.local.label }" debe ser menor o igual a ${ err.local.limit } caracteres`;
                break;
            case 'string.pattern.base':
                err.message = `"${ err.local.label} " no cumple con el regex: ${ err.local.regex }`;
                break;
            case 'string.invalid':
                err.message = `"${ err.local.label }" con formato inválido`;
                break;
            case 'date.base':
                err.message = `"${ err.local.label }" debe ser fecha`;
                break;
            case 'date.format':
                err.message = `"${ err.local.label }" debe tener formato (YYYY-MM-DD)`;
                break;
            case 'date.min': 
                err.message = `"${ err.local.label }" debe ser mayor o igual a "${ err.local.limit }"`;
                break;
            case 'decimal.invalid':
                if (err.local.key === 'porcDescuento')
                    err.message = `"${ err.local.label }" debe estar entre 0.00 y 100.00`;
                else if (err.local.key === 'cantSolicitada' || err.local.key === 'ice' || err.local.key === 'irbpnr' )
                    err.message = `"${ err.local.label }" debe ingresar máximo 11 enteros y 4 decimales`;
                else 
                    err.message = `"${ err.local.label }" debe ingresar máximo 11 enteros y 2 decimales`;
                break;
            case 'any.only':
                err.message = `"${err.local.label}" debe ser: S(Si) o N(No)`;
                break;
            default:
                break;
        }
    });
  
    return arrErrors;
};