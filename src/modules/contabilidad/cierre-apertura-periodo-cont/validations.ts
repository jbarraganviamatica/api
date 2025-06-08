import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { 
    validId, 
    validTextoEmpty,
    validFechaNoNull, 
    validNumero
} from '@viamatica/mv3-lib-back-validaciones';
import { bodyArrObjIngDetCierre } from "../cierre-apertura-mensual/validations";

export const getAllPeriodoContValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        campoBusqueda   : validTextoEmpty('campoBusqueda', 150),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
}

export const getByCodPeriodoContValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codSecPeriodo   : validId('codSecPeriodo')
    })
};

export const getComboByCodEmpresaValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa')
    })
};

export const periodoModel = {
    codEmpresa      : validId('codEmpresa'),
    fecIniPeriodo   : validFechaNoNull('fecIniPeriodo'),
    fecFinPeriodo   : validFechaNoNull('fecFinPeriodo')
};

export const insertPeriodoContValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...periodoModel
        }).required().messages({
            'any.required' : `"cabecera" es requerido`
        }), 

        arrIngDetMeses: Joi.array().items(bodyArrObjIngDetCierre)
            .required().messages({
                'any.required' : `"arrIngDetMeses" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            })
    })
};

export const updatePeriodoContValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codSecPeriodo   : validId('codSecPeriodo')
    }),
    body: Joi.object().keys({
        fecIniPeriodo   : validFechaNoNull('fecIniPeriodo'),
        fecFinPeriodo   : validFechaNoNull('fecFinPeriodo')
    })
}; 

export const deletePeriodoContValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codSecPeriodo   : validId('codSecPeriodo')
    })
};

export const aperturarCerrarMesValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codSecPeriodo   : validId('codSecPeriodo')
    })
}; 