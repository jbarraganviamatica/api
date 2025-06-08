import { Joi } from "express-validation";
import { bodyArrObjActPlantillaDet, bodyArrObjIngPlantillaDet } from "../plantilla-asientos-det/validations";
import { validId, validIdArray, validNumero, validOpciones, validTextoEmpty, validFechaNoNull } from '@viamatica/mv3-lib-back-validaciones';
import { validarErroresArrObj } from "../asiento-contable-det/validations";

export const getAllAsientosPlantillaValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        campoBusqueda    : validTextoEmpty('campoBusqueda', 100),
        estPlantilla     : validOpciones('estPlantilla', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

export const getAllAsientosPlantillaSinPagValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        campoBusqueda    : validTextoEmpty('campoBusqueda', 100),
        estPlantilla     : validOpciones('estPlantilla', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    })
};

export const getByCodCabPlantillaValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabPlantilla  : validId('codCabPlantilla')
    })
};

export const getComboPlantillaValidate = {
    query: Joi.object().keys({  
        codEmpresa: validId('codEmpresa')
    })
};

export const plantillaCabModel = {
    codEmpresa              : validId('codEmpresa'),
    codMoneda               : validId('codMoneda'),
    codSucursal             : validId('codSucursal'),
    codTipoMov              : validId('codTipoMov'),
    descripcionPlantilla    : validTextoEmpty('descripcionPlantilla', 300),
    estPlantilla            : validOpciones('estPlantilla', ['A', 'I'], 'A(Activo) e I(Inactivo)'),
    fecIngreso              : validFechaNoNull('fecIngreso'),
    glosa                   : validTextoEmpty('glosa', 300),
    nomPlantilla            : validTextoEmpty('nomPlantilla', 40),
};

export const insertAsientoPlantillaValidate = {
    body: Joi.object().keys({
        datosInformativos: Joi.object().keys({
            ...plantillaCabModel
        }).required().messages({
                'any.required' : `"datosInformativos" es requerido`
        }),

        arrObjIngDetPlantilla: Joi.array().items(bodyArrObjIngPlantillaDet)
            .required().messages({
                'any.required' : `"arrObjIngDetPlantilla" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            })
    })
};

export const updateAsientoPlantillaValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codCabPlantilla : validId('codCabPlantilla')
    }),
    body: Joi.object().keys({
        datosInformativos: Joi.object().keys({
            ...plantillaCabModel
        }).required().messages({
            'any.required' : `"datosInformativos" es requerido`
        }),

        arrObjIngDetPlantilla: Joi.array().items(bodyArrObjIngPlantillaDet)
            .required().messages({
                'any.required' : `"arrObjIngDetPlantilla" es requerido`
            }).error((errors:any) => {
                return validarErroresArrObj(errors);
            }),

        arrObjActDetPlantilla: Joi.array().items(bodyArrObjActPlantillaDet)
            .required().messages({
                'any.required' : `"arrObjActDetPlantilla" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            }),

        arrElimDetPlantilla: Joi.array()
            .required()
            .items(validIdArray('arrElimDetPlantilla'))
            .error((errors: any) => {
                return validarErroresArrObj(errors);
            })
    })
};

export const deleteAsientoPlantillaValidate = {
    params: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        codCabPlantilla : validId('codCabPlantilla')
    })
};