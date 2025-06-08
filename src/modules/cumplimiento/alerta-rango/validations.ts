import { 
    customValidDecimal12Ent2Dec, 
    validId, 
    validNumero, 
    validNumeroNull, 
    validOpciones, 
    validTextoBase64, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllAlertaRangoValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodAlertaRangoValidate = {
    params: Joi.object().keys({
        codAlertaRango: validId('codAlertaRango')
    })
};

export const alertaRangoModel = {
    codTipoAlerta    : validNumeroNull('codTipoAlerta'),
    nombre  : validTextoEmpty('nombre',255),
    texto  : validTextoEmpty('texto',255),
    color     : validTextoBase64('color'),
    rangoDesde : customValidDecimal12Ent2Dec('rangoDesde'),
    rangoHasta : customValidDecimal12Ent2Dec('rangoHasta'),
    estado          : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertAlertaRangoValidate = {
    body: Joi.object().keys({
        ...alertaRangoModel
    })
};

export const updateAlertaRangoValidate = {
    params: Joi.object().keys({
        codAlertaRango: validId('codAlertaRango'),
    }),
    body: Joi.object().keys({
        ...alertaRangoModel
    })
};