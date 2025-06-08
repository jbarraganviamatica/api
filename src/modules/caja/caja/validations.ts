import { 
    customValidDecimal12Ent2Dec,
    validId, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
    validTextoNoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllCajBankCajaValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId("codEmpresa"),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        tipoCaja: validOpciones('tipoCaja', ['COB', 'CHC', ''], 'COB(COB) o CHC(CHICA)'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) - I(Inactivo) - vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    }),
};

export const getComboCajBankCajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
        tipoCaja: validOpciones('tipoCaja', ['COB', 'CHC'], 'COB(COB) o CHC(CHICA)'),
    }),
};

export const getAutocompleteCajBankRubroValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getByCodCajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaja   : validId('codCaja')
    })
};

export const getByCodCajeroValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCajero : validId('codCajero')
    })
};

export const getAutocompleteTipoCajaAndTipoUsuarioValidate = {
    query: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
        tipoCaja  : validOpciones('tipoCaja', ['COB', 'CHC'], 'COB(COB) o CHC(CHICA)'),
        tipUsuario: validOpciones('tipUsuario', ['E', 'A'], 'E(Estándar) o A(Administrador)'),
        codUsuario: validId('codUsuario'),
        nomCaja   : validTextoEmpty('nomCaja', 100)
    })
};

export const cajaModel = {
    nomCaja          : validTextoEmpty('nomCaja', 100),
    tipoCaja         : validOpciones('tipoCaja', ['COB', 'CHC'], 'COB(COB) o CHC(CHICA)'),
    codUsuario       : validId('codUsuario'),
    valorInicial     : customValidDecimal12Ent2Dec('valorInicial'),
    codMoneda        : validId('codMoneda'),
    estCaja          : validOpciones('estCaja', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    minVale          : customValidDecimal12Ent2Dec('minVale'),
    maxVale          : customValidDecimal12Ent2Dec('maxVale'),
    maxCaja          : customValidDecimal12Ent2Dec('maxCaja'),
    codCuenta        :  validId('codCuenta'),
}

export const insertCajBankCajaValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        ...cajaModel
    })
};

export const updateCajBankCajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaja: validId('codCaja')
    }),
    body: Joi.object().keys({
        ...cajaModel
    })
};

export const deleteCajBankCajaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codCaja: validId('codCaja')
    }),
};

