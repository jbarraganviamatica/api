import { customValidDecimal10Ent4Dec, validFechaDesde, validFechaHasta, validId, validIdNull, validNumero, validOpciones, validTextoEmpty, validTextoNoEmpty } from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllCuentaImpuestoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodImpuestoCuentaValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codImpuesto: validId('codImpuesto')
    })
};

export const autocompleteCuentaImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const comboByTipoCuentaImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        tipoImpuesto     : validOpciones('tipoImpuesto', ['V', 'C'], 'V(Ventas) o C(Compras)'),

    })
};

export const cuentaImpuestoModel = {
    porcentaje       : customValidDecimal10Ent4Dec('porcentaje'),
    tipoImpuesto     : validOpciones('tipoImpuesto', ['V', 'C'], 'V(Ventas) o C(Compras)'),
    descripcion      : validTextoEmpty('descripcion',300),
    codTipoImpuesto  : validId('codTipoImpuesto'),
    codCuenta        : validId('codCuenta'),
    codTipoImpuestoRelacionado        : validIdNull('codTipoImpuestoRelacionado'),
};

export const insertCuentaImpuestoValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codImpuesto      : validId('codImpuesto'),
        ...cuentaImpuestoModel
    })
};

export const updateCuentaImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codImpuesto: validId('codImpuesto')
    }),
    body: Joi.object().keys({
        ...cuentaImpuestoModel
    })
};

export const ajusteTemporalCuentaImpuestoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codImpuesto: validId('codImpuesto')
    }),
    body: Joi.object().keys({
        fechaDesde            : validFechaDesde('fechaDesde'),
        fechaHasta            : validFechaHasta('fechaHasta', 'fechaDesde'),
        porcentajeIva         : customValidDecimal10Ent4Dec('porcentaje')
    })
};