import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllTipoActivoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodTipoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoActivo: validId('codTipoActivo')
    })
};

export const getComboTipoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
    }),
};

export const bodyInsertTipoActivo = {
    codEmpresa                : validId('codEmpresa'),
    nomTipoActivo             : validTextoEmpty('nomTipoActivo',50),
    estTipoActivo               : validOpciones('estTipoActivo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateTipoActivo = {
    nomTipoActivo             : validTextoEmpty('nomTipoActivo',50),
    estTipoActivo               : validOpciones('estTipoActivo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertTipoActivoValidate = {
    body: Joi.object().keys({
        ...bodyInsertTipoActivo
    })
};

export const updateTipoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoActivo: validId('codTipoActivo')
    }),
    body: Joi.object().keys({
        ...bodyUpdateTipoActivo
    })
};

export const deleteTipoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoActivo: validId('codTipoActivo')
    })
};