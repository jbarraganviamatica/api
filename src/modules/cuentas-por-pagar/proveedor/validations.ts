import { 
    validCheck,
    validId, 
    validIdArray, 
    validIdNull, 
    validNumero, 
    validNumeroNull, 
    validOpciones, 
    validTextoEmpty,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { personaModel } from './validationsPersona';
import { bodyArrObjActPersonaContacto, bodyArrObjIngPersonaContacto } from './validationsPersonaContacto';
import { bodyArrObjActPersonaDireccion, bodyArrObjIngPersonaDireccion } from './validationsPersonaDireccion';
import { provAccionistaModel } from '../prov-accionista/validations';

export const getAllProveedorValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        numIdentificacion   : validTextoEmpty('numIdentificacion', 15),
        telefono            : validTextoEmpty('telefono',40),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacío'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa  : validId('codEmpresa'),
        codProveedor  : validId('codProveedor')
    })
};

export const getByCodPersonaValidate = {
    params: Joi.object().keys({
        codEmpresa  : validId('codEmpresa'),
        codPersona  : validId('codPersona')
    })
};

export const getComboProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codClaseProveedor: validId('codClaseProveedor')
    })
};

export const proveedorModel = {
    codTipoProveedor          : validId('proveedor.codTipoProveedor'),
    estProveedor              : validOpciones('proveedor.estProveedor', ['A', 'I'], 'A(Activo) e I(Inactivo)'),
    codCuentaAnticipo         : validIdNull('proveedor.codCuentaAnticipo'),
    codCuenta                 : validIdNull('proveedor.codCuenta'),
    codCuentaGarantia         : validNumeroNull('proveedor.codCuentaGarantia'),
    estTipoPago               : validTextoEmpty('proveedor.estTipoPago',1),
    formaPago                 : validNumeroNull('proveedor.formaPago'),
    codBanco                  : validIdNull('proveedor.codBanco'),
    nroCuenta                 : validTextoEmpty('proveedor.nroCuenta',18),
    codClaseProveedor         : validNumeroNull('proveedor.codClaseProveedor'),
    provLocalExterior         : validOpciones('proveedor.provLocalExterior', ['L', 'E'], 'L(Local) e E(Exterior)'),
    dobleTributacion          : validTextoEmpty('proveedor.dobleTributacion',2),
    pagoSujRetencion          : validTextoEmpty('proveedor.pagoSujRetencion',2),
    tipoCuenta                : validTextoEmpty('proveedor.tipoCuenta',1),
    titularCuenta             : validTextoEmpty('proveedor.titularCuenta',25),
    numeroIdentificacionTitular  : validTextoEmpty('proveedor.numeroIdentificacionTitular',15),
    tipoIdentificacionTitular : validTextoEmpty('proveedor.tipoIdentificacionTitular',2),
    estDetallarDeposito       : validTextoEmpty('proveedor.estDetallarDeposito',1),
};

export const insertProveedorValidate = {
    body: Joi.object().keys({
        persona: Joi.object().keys({
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        proveedor: Joi.object().keys({
            codEmpresa: validId('proveedor.codEmpresa'),
            ...proveedorModel
        }).required().messages({
            'any.required' : `"proveedor" es requerido`
        }),

        arrObjIngPersonaDireccion: Joi.array().items(bodyArrObjIngPersonaDireccion)
            .required().messages({
                'any.required' : `"arrObjIngPersonaDireccion" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        arrObjIngPersonaContacto: Joi.array().items(bodyArrObjIngPersonaContacto)
            .required().messages({
                'any.required' : `"arrObjIngPersonaContacto" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        objAccionista: Joi.object().keys({
            ...provAccionistaModel
            }).required().messages({
                'any.required' : `"objAccionista" es requerido`
            }),
    })
};

export const updateProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codProveedor: validId('codProveedor')
    }),
    body: Joi.object().keys({
        persona: Joi.object().keys({
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        proveedor: Joi.object().keys({
            ...proveedorModel,
            codPersona: validId('persona.codPersona')
        }).required().messages({
            'any.required' : `"proveedor" es requerido`
        }),

        arrObjIngPersonaDireccion: Joi.array().items(bodyArrObjIngPersonaDireccion)
            .required().messages({
                'any.required' : `"arrObjIngPersonaDireccion" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActPersonaDireccion: Joi.array().items(bodyArrObjActPersonaDireccion)
            .required().messages({
                'any.required' : `"arrObjActPersonaDireccion" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrElimCodSecuenciaDir: Joi.array()
            .required()
            .items(validIdArray('arrElimCodSecuenciaDir'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjIngPersonaContacto: Joi.array().items(bodyArrObjIngPersonaContacto)
            .required().messages({
                'any.required' : `"arrObjIngPersonaContacto" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActPersonaContacto: Joi.array().items(bodyArrObjActPersonaContacto)
            .required().messages({
                'any.required' : `"arrObjActPersonaContacto" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        arrElimCodSecuenciaCont: Joi.array()
            .required()
            .items(validIdArray('arrElimCodSecuenciaCont'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        objAccionista: Joi.object().keys({
            ...provAccionistaModel
        }).required().messages({
            'any.required' : `"objAccionista" es requerido`
        }),
    })
};

export const deleteProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codProveedor : validId('codProveedor'),
    })
};