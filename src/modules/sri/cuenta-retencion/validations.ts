import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    customValidPorcentaje,
    validTextoNoEmpty,
    validNumeroNull,
    customValidDecimal12Ent2Dec,
    customValidDecimal10Ent4Dec,
    customValidDecimal10Ent4DecYMin
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllCuentaRetencionValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodCuentaRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codRetencion: validId('codRetencion')
    })
};

export const getAllPtvCuentaRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
    })
};

export const autocompleteCuentaRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getAutocompleteByTipoRetValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        campoBusqueda   : validTextoEmpty('campoBusqueda', 50),
        codTipoRetencion: validId('codTipoRetencion')
    })
};

export const cuentaRetencionModel = {
    codigoSri        : validId('codigoSri'),
    porcentajeRet    : customValidDecimal10Ent4Dec('porcentajeRet'),
    retUsoDividendo  : validOpciones('retUsoDividendo', ['S', 'N'], 'S(Si) o N(No)'),
    permitePtoVenta  : validOpciones('permitePtoVenta', ['S', 'N'], 'S(Si) o N(No)'),
    descripcion      : validTextoEmpty('descripcion',300),
    codTipoRetencion : validId('codTipoRetencion'),
    estado           : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codCuentaCxp     : validId('codCuentaCxp'),
    codCuentaCxc     : validId('codCuentaCxc'),
    retUsoRango      : validOpciones('retUsoRango', ['S', 'N'], 'S(Si) o N(No)'),
    rangoDesde       : customValidDecimal12Ent2Dec('rangoDesde'),
    rangoHasta       : customValidDecimal12Ent2Dec('rangoHasta'),
};
export const insertCuentaRetencionValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        ...cuentaRetencionModel
    })
};

export const updateCuentaRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codRetencion: validId('codRetencion')
    }),
    body: Joi.object().keys({
        ...cuentaRetencionModel
    })
};

export const deleteCuentaRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codRetencion: validId('codRetencion')
    })
};