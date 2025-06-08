import { 
    customValidDecimal12Ent2Dec, 
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllCatalogoValidate = {
    query: Joi.object().keys({
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        codCatalogo         : validIdNull('codCatalogo'),
        codTipoCatalogo     : validIdNull('codTipoCatalogo'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodCatalogoValidate = {
    params: Joi.object().keys({
        codCatalogo: validId('codCatalogo')
    })
};

export const getComboByTipoCatalogoValidate = {
    params: Joi.object().keys({
        codTipoCatalogo: validIdNull('codTipoCatalogo')
    })
};

export const catalogoModel = {
    descripcion      : validTextoEmpty('descripcion',255),
    valoracion       : customValidDecimal12Ent2Dec('valoracion'),
    codAdicional     : validTextoEmpty('codAdicional', 25),
    estado           : validOpciones('estado', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const insertCatalogoValidate = {
    body: Joi.object().keys({
        codTipoCatalogo  : validIdNull('codTipoCatalogo'),
        ...catalogoModel
    })
};

export const updateCatalogoValidate = {
    params: Joi.object().keys({
        codCatalogo: validId('codCatalogo')
    }),
    body: Joi.object().keys({
        ...catalogoModel
    })
};
