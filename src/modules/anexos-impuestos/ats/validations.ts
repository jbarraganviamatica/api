import { Joi } from "express-validation";
import { 
    validId, 
    validFechaDesde, 
    validFechaHasta, 
    validTextoEmpty, 
    validNumero, 
    validFechaNoNull 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 100),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
}

export const getByCodCompraValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codMovimiento    : validId('codMovimiento')
    })
};

export const updateCompraValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMovimiento           : validId('codMovimiento')
    }),
    body: Joi.object().keys({
        numAutorizacion         : validTextoEmpty('numAutorizacion', 50),
        serie1Mov               : validTextoEmpty('serie1Mov', 18),
        serie2Mov               : validTextoEmpty('serie2Mov', 18),
        numMovimiento           : validTextoEmpty('numMovimiento', 18),
        codTipoSustento         : validId('codTipoSustento'),
        fecDocumento            : validFechaNoNull('fecDocumento'),
        fecVencimiento          : validFechaNoNull('fecVencimiento'),
        codTipoComprobante      : validId('codTipoComprobante'),
        concepto                : validTextoEmpty('concepto', 400)
    })
}; 