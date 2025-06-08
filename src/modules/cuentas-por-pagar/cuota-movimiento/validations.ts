import { Joi } from 'express-validation';
import { customValidDecimal12Ent2Dec } from '@viamatica/mv3-lib-back-validaciones';
import { 
    validFechaNull, 
    validId, 
    validOpciones, 
    customValidPorcentaje 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllByCuotaMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
        codMovimiento: validId('codMovimiento'),
    }),
};

export const insertCuotaMovimientoValidate = {
    body: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        codMovimiento : validId('codMovimiento'),
        valorCuota    : customValidDecimal12Ent2Dec('valorCuota'),
        abono         : customValidDecimal12Ent2Dec('abono'),
        saldo         : customValidDecimal12Ent2Dec('saldo'),
        fecVencimiento: validFechaNull('fecVencimiento'),
        estCuota      : validOpciones('estCuota', ['A'], 'A(Activo)'),
        estPagoCuota  : validOpciones('estPagoCuota', ['T', 'P'], 'T(Total), P(Parcial)'),
        codCuenta     : validId('codCuenta'),
        tipoCuota     : validOpciones('tipoCuota', ['R'], 'R(Retención)'),
        porcentaje    : customValidPorcentaje('porcentaje'),
        estAprobacion : validOpciones('estAprobacion', ['AP'], 'AP(Aprobado)')
    })
};

export const updateCuotaMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento') 
    }),
    body: Joi.object().keys({
        secCuota: validId('secCuota'),
        estCuota: validOpciones('estCuota', ['A', 'I'], 'A(Activo), I(Inactivo)'),
    })  
};