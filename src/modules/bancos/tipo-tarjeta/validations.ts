import { validId,validTextoNoEmpty,validOpciones,validTextoEmpty, validNumero, validNumeroNull } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllByCodEmpresaValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
    })
};

export const getAllTipoTarjetaValidate = {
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

export const autocompleteTipoTarjetaValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getByCodTipoTarjetaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoTarjeta: validId('codTipoTarjeta')
    })
};

export const getComboTipoTarjetaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};

export const bodyInsertTipoTarjeta = {
    codEmpresa           : validId('codEmpresa'),
    nomTipoTarjeta       : validTextoNoEmpty('nomTipoTarjeta',100),
    codCuenta            : validId('codCuenta'),
    estado               : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateTipoTarjeta = {
    nomTipoTarjeta       : validTextoNoEmpty('nomTipoTarjeta',100),
    codCuenta            : validId('codCuenta'),
    estado               : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};


export const insertTipoTarjetaValidate = {
    body: Joi.object().keys({
        ...bodyInsertTipoTarjeta
    })
};

export const updateTipoTarjetaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoTarjeta: validId('codTipoTarjeta')
    }),
    body: Joi.object().keys({
        ...bodyUpdateTipoTarjeta
    })
};

export const deleteTipoTarjetaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codTipoTarjeta: validId('codTipoTarjeta')
    })
};