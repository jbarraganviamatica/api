import { Joi } from 'express-validation';
import { validIdNull } from '@viamatica/mv3-lib-back-validaciones';
import { 
    validId, 
    customValidDecimal12Ent2Dec, 
    validTextoNoEmpty, 
    validNumero,
    validTextoEmpty
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllAsientosPlantillaDetValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabPlantilla  : validTextoNoEmpty('codCabPlantilla', 18),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

export const bodyIngAsientoPlantillaDet = {
    codCentroCosto       : validIdNull('codCentroCosto'),
    codCuenta            : validId('codCuenta'),
    txtDetalle           : validTextoNoEmpty('txtDetalle', 300),
    valMonedaLocalDebito : customValidDecimal12Ent2Dec('valMonedaLocalDebito'),
    valMonedaLocalCredito: customValidDecimal12Ent2Dec('valMonedaLocalCredito'),
};

export const bodyActAsientoPlantillaDet = {
    secDetPlantilla      : validId('secDetPlantilla'),
    codCentroCosto       : validIdNull('codCentroCosto'),
    codCuenta            : validId('codCuenta'),
    txtDetalle           : validTextoNoEmpty('txtDetalle', 300),
    valMonedaLocalDebito : customValidDecimal12Ent2Dec('valMonedaLocalDebito'),
    valMonedaLocalCredito: customValidDecimal12Ent2Dec('valMonedaLocalCredito'),
};

export const bodyArrObjIngPlantillaDet =  {
    ...bodyIngAsientoPlantillaDet
};

export const bodyArrObjActPlantillaDet =  {
    ...bodyActAsientoPlantillaDet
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
                err.message = `"${ err.local.label }" debe ingresar máximo 12 enteros y 2 decimales"`;
                break;    
            default:
                break;
        }
    });
    
    return arrErrors;
};