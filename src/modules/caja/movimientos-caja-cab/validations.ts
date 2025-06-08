import { 
    customValidDecimal12Ent2Dec,
    validFechaNoNull,
    validId, 
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAutocompleteValesPorLiquidarValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codRubro            : validId('codRubro'),
        campoBusqueda       : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const insertMovimientoCajaDepositoValidate = {
    body: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        codCaja       : validId('codCaja'),
        codRubro      : validId('codRubro'),
        codTipoMov    : validId('codTipoMov'),
        secMovimiento : validId('secMovimiento'),
        monto         : customValidDecimal12Ent2Dec('monto'),
        detalle       : validTextoNoEmpty('detalle', 150),
        horaMovimiento: validTextoNoEmpty('horaMovimiento', 15),
        beneficiario  : validTextoNoEmpty('beneficiario', 20),
        codMoneda     : validId('codMoneda'),
        estUsoMovCaja : validTextoNoEmpty('estUsoMovCaja', 1),
        estTipoMov    : validTextoNoEmpty('estTipoMov', 1),
        fechaApertura : validFechaNoNull('fechaApertura')
    })
};

export const insertMovimientoCajaCobroAbonoValidate = {
    body: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        codCaja       : validId('codCaja'),
        codRubro      : validId('codRubro'),
        codTipoMov    : validId('codTipoMov'),
        secMovimiento : validId('secMovimiento'),
        monto         : customValidDecimal12Ent2Dec('monto'),
        recibiDe      : validTextoNoEmpty('recibiDe', 40),
        detalle       : validTextoNoEmpty('detalle', 150),
        horaMovimiento: validTextoNoEmpty('horaMovimiento', 15),
        beneficiario  : validTextoNoEmpty('beneficiario', 20),
        codMoneda     : validId('codMoneda'),
        estUsoMovCaja : validTextoNoEmpty('estUsoMovCaja', 1),
        estTipoMov    : validTextoNoEmpty('estTipoMov', 1),
        fechaApertura : validFechaNoNull('fechaApertura'),
        codCabTransaccion  : validTextoNoEmpty('codCabTransaccion', 18),
    })
};

export const hardDeleteMovimientoCajaValidate = {
    query: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        listaSecMovimientosCaja: validTextoNoEmpty('listaSecMovimientosCaja', 100)
    })
};