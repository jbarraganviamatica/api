import {
    validId,
    validNumero,
    validOpciones,
    validTextoEmpty,
    validTextoNoEmpty,
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllConceptosDebajaValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('busqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodConceptosDebajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codConceptosDebaja: validId('codConceptosDebaja')
    })
};

export const getComboConceptosDebajaValidate = {
    params: Joi.object().keys({
      codEmpresa: validId("codEmpresa"),
    }),
};

export const conceptosDebajaModel = {
    codEmpresa               : validId('codEmpresa'),
    nomConceptosDebaja       : validTextoNoEmpty('nomConceptosDebaja',100),
    estConceptosDebaja       : validOpciones('estConceptosDebaja', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codCuentaGasto           : validNumero('codCuentaGasto'),
};

export const bodyUpdateConceptosDebaja = {
    nomConceptosDebaja       : validTextoNoEmpty('nomConceptosDebaja',100),
    estConceptosDebaja       : validOpciones('estConceptosDebaja', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codCuentaGasto           : validNumero('codCuentaGasto'),
};

export const insertConceptosDebajaValidate = {
    body: Joi.object().keys({
        ...conceptosDebajaModel
    })
};

export const updateConceptosDebajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codConceptosDebaja: validId('codConceptosDebaja')
    }),
    body: Joi.object().keys({
        ...bodyUpdateConceptosDebaja
    })
};

export const deleteConceptosDebajaValidate = {
  params: Joi.object().keys({
      codEmpresa: validId('codEmpresa'),
      codConceptosDebaja: validId('codConceptosDebaja')
  })
};
