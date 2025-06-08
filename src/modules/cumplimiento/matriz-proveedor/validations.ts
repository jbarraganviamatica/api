import { 
    customValidDecimal12Ent2Dec,
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoBase64, 
    validTextoEmpty,
    validTextoNoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { personaModel } from './validationsPersona';
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';

export const getAllMatrizProveedorValidate = {
    query: Joi.object().keys({
        codProveedor        : validIdNull('codProveedor'),
        codMatriz           : validIdNull('codMatriz'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodMatrizValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz')
    })
};

export const proveedorModel = {
    codEmpresa       : validId('proveedor.codEmpresa'),
    codTipoProveedor : validId('proveedor.codTipoProveedor'),
    codCuenta        : validIdNull('proveedor.codCuenta'),
    estProveedor     : validOpciones('proveedor.estProveedor', ['A', 'I'], 'A(Activo) e I(Inactivo)')
};

export const matrizProveedorModel = {
    calificacionRiesgoSinControles      : customValidDecimal12Ent2Dec('matriz.calificacionRiesgoSinControles'),
    valoracionControlesAplicados        : customValidDecimal12Ent2Dec('matriz.valoracionControlesAplicados'),
    justificacionAlerta                 : validOpciones('matriz.justificacionAlerta', ['S', 'N'], 'S(Si) o N(No)'),
    calificacionRiesgoConControles      : customValidDecimal12Ent2Dec('matriz.calificacionRiesgoConControles'),
    codProcedimientoRecomendado         : validId('matriz.codProcedimientoRecomendado'),
    estado                              : validOpciones('matriz.estado', ['A', 'I'], 'A(Activo) e I(Inactivo)'),
    codNivelRiesgoSinControles          : validId('matriz.codNivelRiesgoSinControles'),
    codProcedimientoRecomendadoSinControles  : validId('matriz.codProcedimientoRecomendadoSinControles'),
    codValoracionControlesAplicados          : validId('matriz.codValoracionControlesAplicados'),
    codNivelRiesgoConControles          : validId('matriz.codNivelRiesgoConControles')
};

export const objDetalleMatrizBody = {
    codSeccion      : validId('detalle.codSeccion'),
    tipoCatalogo    : validTextoNoEmpty('detalle.tipoCatalogo', 1),
    codSeccionCatalogo : validIdNull('detalle.codSeccionCatalogo'),
    codCatalogo     : validIdNull('detalle.codCatalogo'),
    codPais         : validIdNull('detalle.codPais'),
    codCiudad       : validIdNull('detalle.codCiudad'),
    codActividad    : validIdNull('detalle.codActividad'),
    valoracion      : customValidDecimal12Ent2Dec('detalle.valoracion'),
    puntaje         : customValidDecimal12Ent2Dec('detalle.puntaje'),
    ponderacion     : customValidDecimal12Ent2Dec('detalle.ponderacion')
};

export const objUpdateDetalleMatrizBody = {
    secDetalle      : validId('detalle.secDetalle'),
    ...objDetalleMatrizBody
};

export const objControlMatrizBody = {
    codControl      : validId('detalle.codControl'),
    valoracion      : customValidDecimal12Ent2Dec('detalle.valoracion'),
    adjunto         : validTextoBase64('detalle.adjunto'),
};

export const insertMatrizProveedorValidate = {
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validIdNull('persona.codPersona'),
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        proveedor: Joi.object().keys({
            codEmpresa: validId('proveedor.codEmpresa'),
            codProveedor: validIdNull('proveedor.codProveedor'),
            ...proveedorModel
        }).required().messages({
            'any.required' : `"proveedor" es requerido`
        }),

        matrizProveedor: Joi.object().keys({
           ...matrizProveedorModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        arrObjDetalleMatriz: Joi.array().items(objDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }), 
        arrObjControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),        
    })
};

export const updateMatrizProveedorValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz'),
    }),
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validId('persona.codPersona'),
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        proveedor: Joi.object().keys({
            codEmpresa: validId('proveedor.codEmpresa'),
            codProveedor: validId('proveedor.codProveedor'),
            ...proveedorModel
        }).required().messages({
            'any.required' : `"proveedor" es requerido`
        }),

        matrizProveedor: Joi.object().keys({
           ...matrizProveedorModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        arrObjIngDetalleMatriz: Joi.array().items(objDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjIngDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActDetalleMatriz: Joi.array().items(objUpdateDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjActDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        arrObjElimDetalleMatriz: Joi.array().items({
            secDetalle      : validId('secDetalle'),
            codSeccion      : validId('codSeccion'),
        }).required().messages({'any.required' : `"arrObjElimDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjIngControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjActControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }), 

        arrObjElimControlMatriz: Joi.array()
            .required().messages({'any.required' : `"arrObjElimControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

    })
};