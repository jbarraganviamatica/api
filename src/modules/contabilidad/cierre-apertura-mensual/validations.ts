import { Joi } from "express-validation";
import { validId, validTextoEmpty } from '@viamatica/mv3-lib-back-validaciones';

export const getAllCierreContValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codSecPeriodo    : validId('codSecPeriodo'),
    })
}

export const getByCodCierreContValidate = {
    params: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codCierreContable   : validId('codCierreContable')
    })
};

export const aperturarCerrarMesValidate = {
    params: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codCierreContable   : validId('codCierreContable'),
        codSecPeriodo       : validId('codSecPeriodo')
    })
}; 

export const bodyIngDetCierre = {
    anoCierre   : validTextoEmpty('anoCierre', 5),
    mesCierre   : validTextoEmpty('mesCierre', 2)
};

export const bodyArrObjIngDetCierre = {
    ...bodyIngDetCierre
};