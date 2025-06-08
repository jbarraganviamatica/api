import { 
    customValidDecimal12Ent2Dec, 
    validId, 
    validNumero, 
    validNumeroNull, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllCiudadValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodCiudadValidate = {
    params: Joi.object().keys({
        codCiudad: validId('codCiudad')
    })
};

export const ciudadModel = {
    nombre  : validTextoEmpty('cod_ciudad',255),
    motivo  : validTextoEmpty('motivo',999),
    valorRiesgo     : customValidDecimal12Ent2Dec('valorRiesgo'),
    codPaisErp      : validNumeroNull('codPaisErp'),
    codProvinciaErp : validNumeroNull('codProvinciaErp'),
    codCiudadErp    : validNumeroNull('codCiudadErp'),
    codigo  : validTextoEmpty('codigo',5),
    estado          : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertCiudadValidate = {
    body: Joi.object().keys({
        ...ciudadModel
    })
};

export const updateCuidadValidate = {
    params: Joi.object().keys({
        codCiudad: validId('codCiudad'),
    }),
    body: Joi.object().keys({
        ...ciudadModel
    })
};