import { 
    validId, 
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAutocompleteTarjetaCreditoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getByBinTarjetaCreditoValidate = {
    query: Joi.object().keys({
        codEmpresa           : validId('codEmpresa'),
        codSucursal          : validId('codSucursal'),
        binTarjeta           : validTextoNoEmpty('binTarjeta', 6),
    })
};