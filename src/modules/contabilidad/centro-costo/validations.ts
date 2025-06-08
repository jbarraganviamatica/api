import { 
    validId,
    validTextoNoEmpty,
    validTextoEmpty,
    validOpciones,
    validNumero
 } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getComboCentroCostoByCodEmpresaValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa')
    })
};

export const autocompleteCentroCostoValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        campoBusqueda   : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getAllCentroCostoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodCentroCostoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCentroCosto : validId('codCentroCosto')
    })
};

export const centroCostoModel = {
    codEmpresa       : validId('codEmpresa'),
    codCentroCosto   : validId('codCentroCosto'),
    abrCentroCosto   : validTextoEmpty('abrCentroCosto',5),
    descripcion      : validTextoEmpty('descripcion',40),
    estado           : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
};

export const bodyInsertCentroCosto = {
    codEmpresa       : validId('codEmpresa'),
    abrCentroCosto   : validTextoEmpty('abrCentroCosto',5),
    descripcion      : validTextoEmpty('descripcion',40),
    estado           : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
};


export const bodyUpdateCentroCosto = {
    abrCentroCosto   : validTextoEmpty('abrCentroCosto',5),
    descripcion      : validTextoEmpty('descripcion',40),
    estado           : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
};



export const insertCentroCostoValidate = {
    body: Joi.object().keys({
        ...bodyInsertCentroCosto
    })
};

export const updateCentroCostoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codCentroCosto : validId('codCentroCosto'),
    }),
    body: Joi.object().keys({
        ...bodyUpdateCentroCosto
    })
};

export const deleteCentroCostoValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCentroCosto     : validId('codCentroCosto'),
    })
};