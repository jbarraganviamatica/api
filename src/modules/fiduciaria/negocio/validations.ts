import { 
    validId, 
    validIdNull, 
    validNumero, 
    validNumeroTextoEmptyMinMax, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllNegocioPersonaValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 100),
        numIdentificacion   : validNumeroTextoEmptyMinMax('numIdentificacion',0, 15),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodNegocioValidate = {
    params: Joi.object().keys({
        codNegocio: validId('codNegocio')
    })
};