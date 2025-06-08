import { 
    customValidDecimal12Ent2Dec, 
    validFechaDesde, 
    validFechaHasta, 
    validFechaNoNull, 
    validId,
    validIdArray,
    validNumero,
    validNumeroTextoEmptyMinMax,
    validNumeroTextoNoEmptyMinMax,
    validOpciones, 
    validTextoEmpty, 
    validTextoNoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";
import { 
    bodyArrObjIngAsientoContableDet, 
    validarErroresArrObj, 
    bodyArrObjActAsientoContableDet 
} from '../asiento-contable-det/validations';

export const getAllAsientosContablesValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        campoBusqueda    : validTextoEmpty('campoBusqueda', 100),
        codTipoMov       : validNumero('codTipoMov'),
        fecEmisionDesde  : validFechaDesde('fecEmisionDesde'),
        fecEmisionHasta  : validFechaHasta('fecEmisionHasta', 'fecEmisionDesde'),
        codCabTransaccion: validNumeroTextoEmptyMinMax('codCabTransaccion', 0, 18),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

export const getAllByCodTurnoPtvValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codTurnoPtv: validId('codTurnoPtv')
    })
};

export const getByCodCabTransaccionValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabTransaccion: validNumeroTextoNoEmptyMinMax('codCabTransaccion', 1, 18)
    })
};

export const asientoContableCabModel = {
    codEmpresa           : validId('cabecera.codEmpresa'),
    codTipoMov           : validId('cabecera.codTipoMov'),
    estGrabadoCompleto   : validOpciones('cabecera.estGrabadoCompleto', ['A'], 'A(Activo)'),
    codMoneda            : validId('cabecera.codMoneda'),
    totMonedaLocalDebito : customValidDecimal12Ent2Dec('cabecera.totMonedaLocalDebito'),
    totMonedaLocalCredito: customValidDecimal12Ent2Dec('cabecera.totMonedaLocalCredito'),
    codSucursal          : validId('cabecera.codSucursal'),
    codDepartamento      : validId('cabecera.codDepartamento'),
    fecEmision           : validFechaNoNull('cabecera.fecEmision'),
    glosa                : validTextoNoEmpty('cabecera.glosa', 900)
};

export const insertAsientoContableValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...asientoContableCabModel
        }).required().messages({
                'any.required' : `"cabecera" es requerido`
        }),

        arrObjIngDetalle: Joi.array().items(bodyArrObjIngAsientoContableDet)
            .required().messages({
                'any.required' : `"arrObjIngDetalle" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            })        
    })
};

export const updateAsientoContableValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...asientoContableCabModel,
            codCabTransaccion  : validNumeroTextoNoEmptyMinMax('cabecera.codCabTransaccion', 1, 18),
            tipoAsientoContable: validOpciones('cabecera.tipoAsientoContable', ['M'], 'M(Manual)')
        }).required().messages({
                'any.required' : `"cabecera" es requerido`
        }),

        arrObjIngDetalle: Joi.array().items(bodyArrObjIngAsientoContableDet)
            .required().messages({
                'any.required' : `"arrObjIngDetalle" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            }),

        arrObjActDetalle: Joi.array().items(bodyArrObjActAsientoContableDet)
            .required().messages({
                'any.required' : `"arrObjActDetalle" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            }),
        
        arrElimSecDetTransaccion: Joi.array()
            .required()
            .items(validIdArray('arrElimSecDetTransaccion'))
            .error((errors: any) => {
                return validarErroresArrObj(errors);
            })
    })
};

export const anularAsientoContableValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabTransaccion: validNumeroTextoNoEmptyMinMax('codCabTransaccion', 1, 18)
    })
};

export const updateGlosaValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabTransaccion: validNumeroTextoNoEmptyMinMax('codCabTransaccion', 1, 18)
    }),
    body: Joi.object().keys({
        glosa: validTextoNoEmpty('glosa', 900)
    })
};