import { 
    customValidDecimal12Ent2Dec, 
    customValidPorcentaje, 
    validId,
    validIdNull 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getByCodMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    })
};

export const insertImptoMovimientoValidate = {
    body: Joi.object().keys({
        codEmpresa     : validId('codEmpresa'),
        codMovimiento  : validId('codMovimiento'),
        codTipoImpuesto: validId('codTipoImpuesto'),
        codCuenta      : validIdNull('codCuenta'),
        codImpuesto    : validId('codImpuesto'),
        valorBase      : customValidDecimal12Ent2Dec('valorBase'),
        porcentaje     : customValidPorcentaje('porcentaje'),
        valor          : customValidDecimal12Ent2Dec('valor')
    })
};

export const hardDeleteImptoMovimientoValidate = {
    query: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento'),
        secImpFactura: validId('secImpFactura')
    })
};