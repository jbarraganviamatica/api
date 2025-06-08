import { 
    validId, 
    validTextoEmpty,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllCaracteristicaDatoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        listaParams         : validTextoEmpty('listaParams', 200),
    })
};

export const getAllByCodActivoFijoCaracteristicaDatoValidate = {
    params: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codActivoFijo       : validId('codActivoFijo'),
    })
};
