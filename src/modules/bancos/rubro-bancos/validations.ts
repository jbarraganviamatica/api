import { Joi } from "express-validation";
import { 
    validId, 
    validTextoEmpty, 
    validOpciones,
    validNumero,
    validIdNull,
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllRubroBancoValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        estado                  : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const autocompleteRubroBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getByCodRubroBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codRubroBanco           : validId('codRubroBanco')
    })
};

export const insertRubroBancoValidate = {
    body: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        nomRubroBanco           : validTextoEmpty('nomRubroBanco', 200),
        tipoRubroBanco          : validOpciones('tipoRubroBanco', ['I', 'E', ''], 'I(Ingreso) o E(Egreso)'),
        codCuenta               : validIdNull('codCuenta'),
        estado                  : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)')
    })
};

export const cargarExcelPlantillaRubroBancoValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};

export const updateRubroBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codRubroBanco           : validId('codRubroBanco')
    }),
    body: Joi.object().keys({
        nomRubroBanco           : validTextoEmpty('nomRubroBanco', 200),
        tipoRubroBanco          : validOpciones('tipoRubroBanco', ['I', 'E', ''], 'I(Ingreso) o E(Egreso)'),
        codCuenta               : validIdNull('codCuenta'),
        estado                  : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)')
    })
}; 

export const deleteRubroBancoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codRubroBanco           : validId('codRubroBanco')
    })
}; 