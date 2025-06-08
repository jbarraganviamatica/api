import { 
    customValidDecimal12Ent2Dec, 
    validId, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllActividadValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodActividadValidate = {
    params: Joi.object().keys({
        codActividad: validId('codActividad')
    })
};

export const actividadModel = {
    codigo                  : validTextoEmpty('codigo',8),
    descripcion             : validTextoEmpty('descripcionCombinacion',999),
    descripcionCombinacion  : validTextoEmpty('descripcionCombinacion',999),
    valor                   : customValidDecimal12Ent2Dec('valoracion'),
    estado                  : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertActividadValidate = {
    body: Joi.object().keys({
        ...actividadModel
    })
};

export const updateActividadValidate = {
    params: Joi.object().keys({
        codActividad: validId('codActividad'),
    }),
    body: Joi.object().keys({
        ...actividadModel
    })
};
