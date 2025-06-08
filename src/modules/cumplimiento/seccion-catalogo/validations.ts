import { 
    customValidDecimal12Ent2Dec, 
    validId, 
    validIdArray, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';

export const getAllByCodSeccionValidate = {
    params: Joi.object().keys({
        codSeccion: validId('codSeccion')
    })
};

export const seccionCatalogoModel = {
    codCatalogo         : validIdNull('codCatalogo'),
    tipoCatalogo        : validTextoEmpty('tipoCatalogo',1),
    orden               : validNumero('orden'),
    ponderacion         : customValidDecimal12Ent2Dec('ponderacion'),
    etiqueta            : validTextoEmpty('etiqueta',60),
    estado              : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodySeccionCatalogoUpdate = {
    secSeccionCatalogo  : validId('secSeccionCatalogo'),
    ...seccionCatalogoModel
};

export const insertSeccionCatalogoValidate = {
    body: Joi.object().keys({
        codSeccion: validId('codSeccion'),
        arrObjIngSeccionCatalogo : Joi.array().items(seccionCatalogoModel)
            .required().messages({'any.required' : `"arrObjIngSeccionCatalogo" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};

export const updateSeccionCatalogoValidate = {
    params: Joi.object().keys({
        codSeccion: validId('codSeccion')
    }),
    body: Joi.object().keys({
        arrObjIngSeccionCatalogo : Joi.array().items(seccionCatalogoModel)
            .required().messages({'any.required' : `"arrObjIngSeccionCatalogo" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        arrObjActSeccionCatalogo : Joi.array().items(bodySeccionCatalogoUpdate)
            .required().messages({'any.required' : `"arrObjActSeccionCatalogo" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        arrObjEliSeccionCatalogo: Joi.array()
            .required()
            .items(validIdArray('arrObjEliSeccionCatalogo'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),  
    })
};
