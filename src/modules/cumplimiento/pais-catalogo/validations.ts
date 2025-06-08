import { 
    customValidDecimal12Ent2Dec, 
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

export const bodyObjPaisCatalogo = {
    codPais             : validIdNull('codPais'),
    nombrePais          : validTextoEmpty('nombrePais',255),
    codPaisErp          : validIdNull('codPaisErp'),
    abrPais             : validTextoEmpty('abrPais',3),
    abrNacionalidad     : validTextoEmpty('abrNacionalidad',3),
    codCatalogo         : validIdNull('codCatalogo'),
    nombreCatalogo      : validTextoEmpty('nombreCatalogo',255),
    codAdicional        : validTextoEmpty('codAdicional',25),
    valorRiesgo         : customValidDecimal12Ent2Dec('valorRiesgo'),
    estado              : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyObjEliPaisCatalogo = {
    codPais             : validIdNull('codPais'),
    codCatalogo         : validIdNull('codCatalogo'),
};

export const insertPaisCatalogoValidate = {
    body: Joi.object().keys({
        arrObjPaisCatalogo : Joi.array().items(bodyObjPaisCatalogo)
            .required().messages({'any.required' : `"arrObjPaisCatalogo" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }), 
        arrObjEliPaisCatalogo: Joi.array().items(bodyObjEliPaisCatalogo)
            .required()
            .items(validIdArray('arrObjEliPaisCatalogo'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),  
    })
};
