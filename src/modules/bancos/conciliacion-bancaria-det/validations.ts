import { Joi } from 'express-validation';
import { 
    validId, 
    validNumeroTextoNoEmptyMinMax,
    validFechaNoNull, 
    validTextoEmpty,
    validIdNull,
    validNumero
} from '@viamatica/mv3-lib-back-validaciones';

export const bodyIngConcilacionDet = {
    codMovBancos : validNumeroTextoNoEmptyMinMax('cabeceraMov.codMovBancos', 1, 18),
}

export const bodyArrObjIngConcilacionDet = {
    ...bodyIngConcilacionDet
}

export const getAllDetMovimientosValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codMaestroBancos    : validNumero('codMaestroBancos'),
        fecCorte            : validFechaNoNull('fecCorte'),
        codMovBancos        : validTextoEmpty('codMovBancos', 18),
        codTipoMov          : validIdNull('codTipoMov'),
        descripcion         : validTextoEmpty('descripcion', 250),
        orderBy             : validTextoEmpty('orderBy', 50),
        order               : validTextoEmpty('order', 4),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getAllMovSeleccionadosValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codMaestroBancos    : validId('codMaestroBancos'),
        fecCorte            : validFechaNoNull('fecCorte'),
        codMovBancos        : validTextoEmpty('codMovBancos', 18),
        codTipoMov          : validIdNull('codTipoMov'),
        descripcion         : validTextoEmpty('descripcion', 250),
        codCabConciliacion  : validId('codCabConciliacion')
    })
};