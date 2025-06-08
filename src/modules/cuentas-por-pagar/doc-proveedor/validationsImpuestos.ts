import { Joi } from 'express-validation';
import { 
    customValidDecimal12Ent2Dec, 
    customValidPorcentaje, 
    validId
} from "@viamatica/mv3-lib-back-validaciones";

const detalle = {
    codImpuesto    : validId('codImpuesto'),
    codCuenta      : validId('codCuenta'),
    codTipoImpuesto: validId('codTipoImpuesto'),
    valorBase      : customValidDecimal12Ent2Dec('valorBase'),
    porcentaje     : customValidPorcentaje('porcentaje'),
    valor          : customValidDecimal12Ent2Dec('valor')
};

export const impuestos = {
    detalle: Joi.array().items(detalle)
        .required().messages({
            'any.required' : `"detalle" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObj(errors);
        }),

    totImpuesto : customValidDecimal12Ent2Dec('totImpuesto')
        .error((errors: any) => {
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
                if (err.local.key === 'porcentaje')
                    err.message = `"${ err.local.label }" debe estar entre 0.00 y 100.00`;
                else 
                    err.message = `"${ err.local.label }" debe ingresar máximo 11 enteros y 2 decimales`;
                break;
            default:
                break;
        }
    });
  
    return arrErrors;
};