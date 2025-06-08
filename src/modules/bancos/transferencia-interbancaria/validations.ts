import { Joi } from "express-validation";
import { 
    validFechaDesde, 
    validFechaHasta, 
    validFechaNoNull, 
    validNumero, 
    validNumeroNull, 
    validId, 
    validTextoEmpty,
    customValidDecimal12Ent2Dec, 
    validNumeroTextoNoEmptyMinMax
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllTransferenciaInterValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        codBancoDeb             : validNumeroNull('codBancoDeb'),
        codBancoCre             : validNumeroNull('codBancoCre'), 
        fechaDesde              : validFechaDesde('fechaDesde'),
        fechaHasta              : validFechaHasta('fechaHasta', 'fechaDesde'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const getByCodTransferenciaInterValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codTransferencia        : validId('codTransferencia')
    })
};

export const insertTransferenciaInterValidate = {
    body: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codDepartamento         : validId('codDepartamento'),
        codBancoDeb             : validId('codBancoDeb'),
        codMaestroBancoDeb      : validId('codMaestroBancoDeb'),
        nomBancoDeb             : validTextoEmpty('nomBancoDeb', 50),
        cuentaDeb               : validNumeroTextoNoEmptyMinMax('cuentaDeb', 10, 14), 
        codBancoCre             : validId('codBancoCre'),
        codMaestroBancoCre      : validId('codMaestroBancoCre'),
        nomBancoCre             : validTextoEmpty('nomBancoCre', 50),
        cuentaCre               : validNumeroTextoNoEmptyMinMax('cuentaCre', 10, 14), 
        fechaTransferencia      : validFechaNoNull('fechaTransferencia'),
        monto                   : customValidDecimal12Ent2Dec('monto'),
        descripcion             : validTextoEmpty('descripcion', 300),
        codSucursal             : validId('codSucursal')
    })
};

export const anularTransferenciaInterValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codTransferencia        : validId('codTransferencia')
    })
}; 