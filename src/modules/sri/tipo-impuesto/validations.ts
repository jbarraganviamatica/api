import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllTipoImpuestoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodTipoImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoImpuesto: validId('codTipoImpuesto')
    })
};

export const getComboTipoImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
    }),
};

export const tipoImpuestoModel = {
    codEmpresa                : validId('codEmpresa'),
    codTipoImpuesto           : validId('codTipoImpuesto'),
    descripcionTipoImp        : validTextoEmpty('descripcionTipoImp',40),
    estImpuesto               : validOpciones('estImpuesto', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyInsertTipoImpuesto = {
    codEmpresa                : validId('codEmpresa'),
    descripcionTipoImp        : validTextoEmpty('descripcionTipoImp',40),
    estImpuesto               : validOpciones('estImpuesto', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateTipoImpuesto = {
    descripcionTipoImp        : validTextoEmpty('descripcionTipoImp',40),
    estImpuesto               : validOpciones('estImpuesto', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertTipoImpuestoValidate = {
    body: Joi.object().keys({
        ...bodyInsertTipoImpuesto
    })
};

export const updateTipoImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoImpuesto: validId('codTipoImpuesto')
    }),
    body: Joi.object().keys({
        ...bodyUpdateTipoImpuesto
    })
};

export const deleteTipoImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoImpuesto: validId('codTipoImpuesto')
    })
};