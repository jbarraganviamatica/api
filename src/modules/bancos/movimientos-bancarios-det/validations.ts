import { Joi } from 'express-validation';
import { 
    validId, 
    validIdNull, 
    validNumero, 
    validTextoEmpty, 
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';

export const bodyIngMovBancarioDet = {
    codCuenta       : validId('codCuenta'),
    monto           : validNumero('monto'),
    montoh          : validNumero('montoh'),
    codCentroCosto  : validIdNull('codCentroCosto')
}

export const bodyArrObjIngMovBancarioDet = {
    ...bodyIngMovBancarioDet
}

export const getAllMovBancariosDetValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codMovBancos     : validTextoNoEmpty('codMovBancos', 18),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};