import { Joi } from "express-validation";
import { 
    validId, 
    validTextoEmpty, 
    validTextoNoEmpty, 
    validOpciones,
    validNumero,
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllBancoValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        estBanco                : validOpciones('estBanco', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const autocompleteBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 50),
    })
};

export const getByCodBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codBanco                : validId('codBanco')
    })
};

export const insertBancoValidate = {
    body: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        nomBanco                : validTextoEmpty('nomBanco', 50),
        siglasBanco             : validTextoEmpty('siglasBanco', 4),
        rucBanco                : validTextoNoEmpty('rucBanco', 15),
        codSuper                : validTextoNoEmpty('codSuper', 10),
        estBanco                : validOpciones('estBanco', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
    })
};

export const cargarExcelPlantillaBancoValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};

export const updateBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codBanco                : validId('codBanco')
    }),
    body: Joi.object().keys({
        nomBanco                : validTextoEmpty('nomBanco', 50),
        siglasBanco             : validTextoEmpty('siglasBanco', 4),
        rucBanco                : validTextoNoEmpty('rucBanco', 15),
        codSuper                : validTextoNoEmpty('codSuper', 10),
        estBanco                : validOpciones('estBanco', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
    })
}; 

export const deleteBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codBanco                : validId('codBanco')
    })
}; 