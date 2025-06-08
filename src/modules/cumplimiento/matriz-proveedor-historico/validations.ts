import { 
    validIdNull,
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllMatrizProveedorHistoricoValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        codPersona          : validIdNull('codPersona'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};


