import { Joi } from 'express-validation';
import { bodyArrIngChequeraDet } from '../chequera/validations';
import { 
    validId, 
    validNumero, 
    validOpciones, 
    validTextoEmpty,
    validIdNull,
    validTextoNoEmpty,
    validNumeroNull,
    validFechaNull,
    validNumeroTextoNoEmptyMinMax,
    validNumeroTextoEmptyMinMax
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllCtaBancariaValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        estadoMaestroBan        : validOpciones('estadoMaestroBan', ['A', 'I', ''], 
                                'A(Activo) o I(Inactivo) o vacio'),
        codBanco                : validIdNull('codBanco'),
        tipoCuenta              : validOpciones('tipoCuenta', ['C', 'A', 'E'], 
                                'C(Corriente) o A(Ahorros) o E(Emisor)'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const getComboByCodEmpresaValidate = {
    params: Joi.object().keys({
        codTabla : validId('codTabla')
    })
};

export const getByCodCtaValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMaestroBancos        : validId('codMaestroBancos')
    })
};

export const autocompleteCtaBancariaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        campoBusqueda: validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const ctaBancariaModel = {
    codBanco                    : validIdNull('codBanco'),
    localidadCuenta             : validOpciones('localidadCuenta', ['L', 'I', ''], 
                                'L(Local) o I(Internacional) o vacio'),
    tipoCuenta                  : validOpciones('tipoCuenta', ['C', 'A', 'E', ''], 
                                'C(Corriente) o A(Ahorros) o E(Emisor)'),
    codCuenta                   : validIdNull('codCuenta'),
    nroCuentaBancaria           : validNumeroTextoEmptyMinMax('nroCuentaBancaria', 10, 14),
    fecApertura                 : validFechaNull('fecApertura'),
}

export const ctaCorrienteIng = Joi.object().keys({...bodyArrIngChequeraDet})

export const ctaAhorroEmisorIng = Joi.object().keys({})

export const insertCtaBancariaValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            codEmpresa                  : validId('codEmpresa'),
            ...ctaBancariaModel
        }).required().messages({
            'any.required' : `"cabecera" es requerido`
        }),
        chequera: Joi.when(Joi.ref('cabecera.tipoCuenta'),{
            is:'C',
            then: ctaCorrienteIng
        }).when(Joi.ref('cabecera.tipoCuenta'),{
            is:'A',
            then: ctaAhorroEmisorIng
        }).when(Joi.ref('cabecera.tipoCuenta'),{
            is:'E',
            then: ctaAhorroEmisorIng
        })
    })
};

export const ctaCorrienteAct = Joi.object().keys({
    codChequera    : validId('chequera.codChequera'),
    ...bodyArrIngChequeraDet,
    nroActual      : validNumero('chequera.nroActual'),
    estadoCheque   : validOpciones('chequera.estadoCheque', ['A', 'I'], 'A(Activo) o I(Inactivo)')
}).required().messages({
    'any.required' : `"chequera" es requerido`
    
})

export const ctaAhorroEmisorAct = Joi.object().keys({})

export const updateCtaBancariaValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codMaestroBancos : validId('codMaestroBancos')
    }),
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...ctaBancariaModel
        }).required().messages({
            'any.required' : `"cabecera" es requerido`
        }),
        chequera: Joi.when(Joi.ref('cabecera.tipoCuenta'),{
            is:'C',
            then: ctaCorrienteAct
        }).when(Joi.ref('cabecera.tipoCuenta'),{
            is:'A',
            then: ctaAhorroEmisorAct
        }).when(Joi.ref('cabecera.tipoCuenta'),{
            is:'E',
            then: ctaAhorroEmisorAct
        })
    })
};

export const cargarExcelPlantillaCtaBancariaValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};