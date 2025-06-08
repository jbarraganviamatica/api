import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllTipoRetencionValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodTipoRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoRetencion: validId('codTipoRetencion')
    })
};

export const getComboTipoRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
    }),
};

export const tipoRetencionModel = {
    codEmpresa             : validId('codEmpresa'),
    codTipoRetencion       : validId('codTipoRetencion'),
    descripcionTipoRet     : validTextoEmpty('descripcionTipoImp',40),
    abreviacion            : validTextoEmpty('abreviacion',3),
    estRetencion           : validOpciones('estRetencion', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codSriTipoRetencion    : validId('codSriTipoRetencion'),
};

export const bodyInsertTipoRetencion = {
    codEmpresa             : validId('codEmpresa'),
    descripcionTipoRet     : validTextoEmpty('descripcionTipoRet',40),
    abreviacion            : validTextoEmpty('abreviacion',4),
    estRetencion           : validOpciones('estRetencion', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codSriTipoRetencion    : validId('codSriTipoRetencion'),
};

export const bodyUpdateTipoRetencion = {
    descripcionTipoRet     : validTextoEmpty('descripcionTipoRet',40),
    abreviacion            : validTextoEmpty('abreviacion',4),
    estRetencion           : validOpciones('estRetencion', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codSriTipoRetencion    : validId('codSriTipoRetencion'),
};

export const insertTipoRetencionValidate = {
    body: Joi.object().keys({
        ...bodyInsertTipoRetencion
    })
};

export const updateTipoRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoRetencion: validId('codTipoRetencion')
    }),
    body: Joi.object().keys({
        ...bodyUpdateTipoRetencion
    })
};

export const deleteTipoRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoRetencion: validId('codTipoRetencion')
    })
};