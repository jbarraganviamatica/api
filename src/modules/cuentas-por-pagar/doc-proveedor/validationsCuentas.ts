import { 
    customValidDecimal11Ent4Dec, 
    validId, 
    validOpciones, 
    validIdNull, 
    customValidDecimal12Ent2Dec,
    customValidPorcentaje,
    validNumero
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

const detalle = {
    codCuenta      : validId('codCuenta'),
    estadoGrabaIva : validOpciones('estadoGrabaIva', ['S', 'N'], 'S(Si) o N(No)'),
    monto          : customValidDecimal11Ent4Dec('monto'),
    ice            : customValidDecimal11Ent4Dec('ice'),
    irbpnr         : customValidDecimal11Ent4Dec('irbpnr'),
    codTipoSustento: validNumero('codTipoSustento'),
    codDeclaracion : validIdNull('codDeclaracion'),
    codRetencionFte: validIdNull('codRetencionFte'),
    codRetencionIva: validIdNull('codRetencionIva'),
    tipoPago       : validOpciones('tipoPago', ['B', 'S'], 'B(Bien) o S(Servicio)'),
    codCentroCosto : validIdNull('codCentroCosto'),
    codImpuesto    : validId('codImpuesto'),
};

const totales = {
    iva       : customValidPorcentaje('iva'),
    subtotal0 : customValidDecimal12Ent2Dec('subtotal0'),
    subtotal12: customValidDecimal12Ent2Dec('subtotal12'),
    valIce    : customValidDecimal12Ent2Dec('valIce'),
    total     : customValidDecimal12Ent2Dec('total'),
    valIrbpnr : customValidDecimal12Ent2Dec('valIrbpnr'),  
};

export const cuentas = {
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
                if (err.local.key === 'iva')
                    err.message = `"${ err.local.label }" debe estar entre 0.00 y 100.00`;
                else if (err.local.key === 'monto' || err.local.key === 'ice' || err.local.key === 'irbpnr' )
                    err.message = `"${ err.local.label }" debe ingresar máximo 11 enteros y 4 decimales`;
                else 
                    err.message = `"${ err.local.label }" debe ingresar máximo 11 enteros y 2 decimales`;
                break;
            case 'any.only':
                if (err.local.key === 'estadoGrabaIva')
                    err.message = `"${err.local.label}" debe ser: S(Si) o N(No)`;
                else if (err.local.key === 'tipoPago')
                    err.message = `"${err.local.label}" debe ser: B(Bien) o S(Servicio)`;
                break;
            default:
                break;
        }
    });
  
    return arrErrors;
};