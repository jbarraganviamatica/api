import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { 
    validId, 
    validIdNull, 
    validNumero, 
    validTextoEmpty,
    validFechaNull,
    validOpciones,
    validFechaNoNull,
    customValidDecimal12Ent2Dec,
    validIdArray
} from '@viamatica/mv3-lib-back-validaciones';
import { bodyArrObjIngConcilacionDet } from "../conciliacion-bancaria-det/validations";

export const getAllConciliacionBanValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        codMaestroBancos        : validIdNull('codMaestroBancos'),
        fechaConciAnt           : validFechaNull('fechaConciAnt'),
        fecCorte                : validFechaNull('fecCorte'),
        estConciliacion         : validOpciones('estConciliacion', ['C', 'A', ''], 'C(Conciliado) o A(Preliminar) o vacio'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const getByCodConciliacionBanValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCabConciliacion      : validId('codCabConciliacion')
    })
};

export const getChequesNoCobradosValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codBanco            : validId('codBanco'), 
        nroCuentaBancaria   : validTextoEmpty('nroCuentaBancaria', 15),
        fecMovimiento       : validFechaNoNull('fecMovimiento')
    })
};

export const getFechaCorteAntValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMaestroBancos        : validNumero('codMaestroBancos')
    })
};

export const getUltConciliacionValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMaestroBancos        : validId('codMaestroBancos')
    })
};

export const conciliacionModel = {
    codMaestroBancos            : validId('codMaestroBancos'),
    fecCorte                    : validFechaNoNull('fecCorte'),
    saldoBancos                 : customValidDecimal12Ent2Dec('saldoBancos'),
    fecEmision                  : validFechaNoNull('fecEmision'),
    notas                       : validTextoEmpty('notas', 150)
}

export const insertConciliacionValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            codEmpresa                  : validId('codEmpresa'),
            ...conciliacionModel
        }).required().messages({
                'any.required' : `"cabecera" es requerido`
        }),

        arrObjIngDetMovCheck: Joi.array().items(bodyArrObjIngConcilacionDet)
            .required().messages({
                'any.required' : `"arrObjIngDetMovCheck" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            })
    })
};

export const finalizarConciliacionValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCabConciliacion      : validId('codCabConciliacion')
    })
}; 

export const aperturarConciliacionValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCabConciliacion      : validId('codCabConciliacion')
    })
}; 

export const updateConciliacionValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCabConciliacion      : validId('codCabConciliacion')
    }),
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...conciliacionModel
        }).required().messages({
                'any.required' : `"cabecera" es requerido`
        }),

        arrObjIngDetMovCheck: Joi.array().items(bodyArrObjIngConcilacionDet)
            .required().messages({
                'any.required' : `"arrObjIngDetMovCheck" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        arrObjElimDetMovCheck: Joi.array()
            .required()
            .items(validIdArray('arrObjElimDetMovCheck'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            })
    })
}; 