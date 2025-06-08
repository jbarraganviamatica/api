import { Joi } from "express-validation";
import { 
    validId, 
    validTextoEmpty, 
    validTextoNoEmpty, 
    validAnio, 
    validOpciones,
    validNumero,
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllTipoMovValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 150),
        estTipoMovimiento : validOpciones('estTipoMovimiento', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        tipMovimiento     : validOpciones('tipMovimiento', ['I', 'E', ''], 'I(Ingreso) o E(Egreso) o vacio(Todos)'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getByCodTipoMovValidate = {
    params: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        codTipoMov        : validId('codTipoMov')
    })
};

export const getComboByCodEmpresaValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa')
    })
};

export const getComboTipoMovByCodEmpresaValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        tipMovimiento   : validOpciones('tipMovimiento', ['I', 'E', ''], 'I(Ingreso) o E(Egreso) o vacio(Todos)')
    })
};

export const insertTipoMovValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        nomTipoMov       : validTextoNoEmpty('nomTipoMov', 60),
        abrTipoMov       : validTextoNoEmpty('abrTipoMov', 4),
        anio             : validAnio('anio'),
        tipMovimiento    : validOpciones('tipMovimiento', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
        estTipoMovimiento: validOpciones('estTipoMovimiento', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    })
};

export const updateTipoMovValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codTipoMov      : validId('codTipoMov')
    }),
    body: Joi.object().keys({
        nomTipoMov          : validTextoNoEmpty('nomTipoMov', 60),
        abrTipoMov          : validTextoNoEmpty('abrTipoMov', 4),
        anio                : validAnio('anio'),
        tipMovimiento       : validOpciones('tipMovimiento', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
        secuenciaMovimiento : validNumero('secuenciaMovimiento'),
        estTipoMovimiento   : validOpciones('estTipoMovimiento', ['A', 'I'], 'A(Activo) o I(Inactivo)')
    })
}; 

export const deleteTipoMovValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codTipoMov : validId('codTipoMov')
    })
}; 