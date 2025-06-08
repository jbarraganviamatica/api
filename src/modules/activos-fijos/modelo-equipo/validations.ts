import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    validNumeroNull
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllModeloEquipoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        codClase            : validNumeroNull('codClase'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodModeloEquipoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codModeloEquipo: validId('codModeloEquipo')
    })
};

export const bodyInsertModeloEquipo = {
    codEmpresa                : validId('codEmpresa'),
    descripcion               : validTextoEmpty('nomModeloEquipo',50),
    codClase                  : validId('codClase'),
    estModeloEquipo           : validOpciones('estModeloEquipo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateModeloEquipo = {
    descripcion               : validTextoEmpty('nomModeloEquipo',50),
    codClase                  : validId('codClase'),
    estModeloEquipo           : validOpciones('estModeloEquipo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertModeloEquipoValidate = {
    body: Joi.object().keys({
        ...bodyInsertModeloEquipo
    })
};

export const updateModeloEquipoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codModeloEquipo: validId('codModeloEquipo')
    }),
    body: Joi.object().keys({
        ...bodyUpdateModeloEquipo
    })
};

export const deleteModeloEquipoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codModeloEquipo: validId('codModeloEquipo')
    })
};