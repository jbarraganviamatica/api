import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validNumeroNull,
    validOpciones
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllGrupoCaracteristicaValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        codGrupo            :validNumeroNull('codGrupo'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};