import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllCaracteristicasActivoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda        : validTextoEmpty('campoBusqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodCaracteristicaActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaracteristica: validId('codCaracteristica')
    })
};

export const bodyInsertCaracteristicactivo = {
    codEmpresa                : validId('codEmpresa'),
    nomCaracteristica         : validTextoEmpty('nomCaracteristica',50),
    desCaracteristica         : validTextoNoEmpty("desCaracteristica",150),
    tipoDato                  : validTextoNoEmpty("tipoDato",1),
    longCampo                 : validNumero('longCampo'),
    estCaracteristica         : validOpciones('estCaracteristica', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateCaracteristicaActivo = {
    nomCaracteristica         : validTextoEmpty('nomCaracteristica',50),
    desCaracteristica         : validTextoNoEmpty("desCaracteristica",150),
    tipoDato                  : validTextoNoEmpty("tipoDato",1),
    longCampo                 : validNumero('longCampo'),
    estCaracteristica         : validOpciones('estCaracteristica', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertCaracteristicaActivoValidate = {
    body: Joi.object().keys({
        ...bodyInsertCaracteristicactivo
    })
};

export const updateCaracteristicaActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaracteristica: validId('codCaracteristica')
    }),
    body: Joi.object().keys({
        ...bodyUpdateCaracteristicaActivo
    })
};

export const deleteCaracteristicaActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaracteristica: validId('codCaracteristica')
    })
};

export const getAutocompleteCaracteristicaActivoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codGrupoActivo          : validId('codGrupoActivo'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};