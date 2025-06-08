import { 
    validId, 
    validIdNull, 
    customValidDecimal12Ent2Dec,
    validOpciones, 
    validTextoEmpty
} from "@viamatica/mv3-lib-back-validaciones";

export const formaPagoModelValidate = {
    secDetalle      : validId('secDetalle'),
    tipoFormaPago   : validOpciones('tipoFormaPago', ['BAN', 'NCC', 'TC', 'CC', 'ANT'], 'BAN(Transferencia bancaria), NCC(Nota crédito), TC(Tarjeta crédito), CC(Cruce cuentas), ANT(ANTICIPO)'),
    codFormaPago    : validId('codFormaPago'),
    codCuenta       : validId('codCuenta'),
    codBanco        : validIdNull('codBanco'),
    codMaestroBancos: validIdNull('codMaestroBancos'),
    codDocumento    : validTextoEmpty('codDocumento', 18),
    numDocumento    : validTextoEmpty('numDocumento', 18),
    abono           : customValidDecimal12Ent2Dec('abono'),
};

export const validarErroresArrObjFormaPago = (arrErrors: any) => {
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
                err.message = `"${ err.local.label }" debe ingresar máximo 12 enteros y 2 decimales`;
                break;
            case 'any.only':
                err.message = `"${err.local.label}" debe ser DIF(Diferido), COR(Corriente) o vacío`;
                break;
            default:
                break;
        }
    });
  
    return arrErrors;
};