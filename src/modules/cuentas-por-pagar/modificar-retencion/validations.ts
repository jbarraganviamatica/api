import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validIdNull,
    validFechaDesde,
    validFechaHasta,
    validNumeroTextoNoEmptyMinMax
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllModificarRetencionValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        codTipoComprobante: validTextoEmpty('codTipoComprobante',4), 
        codTipoImpuesto   : validIdNull('codTipoImpuesto'), 
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getByCodMovimientoAndCodSecRetencionValidate = {
    query: Joi.object().keys({
        codEmpresa     : validId('codEmpresa'),
        codMovimiento  : validId('codMovimiento'),
        codSecRetencion: validId('codSecRetencion')
    })
};

export const updateRetencionValidate = {
    params: Joi.object().keys({
        codEmpresa     : validId('codEmpresa'),
        codMovimiento  : validId('codMovimiento'),
    }),
    body: Joi.object().keys({
        codSecRetencion   : validNumero('codSecRetencion'),
        codCabTransaccion : validNumeroTextoNoEmptyMinMax('codCabTransaccion',1,18),
        nroSerieRetencion : validTextoEmpty('nroSerieRetencion',25),
        glosa             : validTextoEmpty('glosa',150),
        codRetencion      : validId('codRetencion'),
        codCuenta         : validId('codCuenta'),
    })
};