import { 
    validId,
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllSeccionValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        tipoFicha           : validOpciones('tipoFicha', ['C', 'P', 'E'], 'C(Cliente), P(Proveedor) o E(Empleado)'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodSeccionValidate = {
    params: Joi.object().keys({
        codSeccion              : validId('codSeccion')
    })
};

export const getAllByTipoFichaValidate = {
    params: Joi.object().keys({
        tipoFicha              : validTextoEmpty('tipoFicha', 1)
    })
};


