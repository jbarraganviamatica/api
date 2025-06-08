import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    validNumeroNull,
    customValidDecimal10Ent4Dec,
    validFechaDesde,
    validFechaHasta
} from '@viamatica/mv3-lib-back-validaciones';
import { customValidPorcentaje, valid10Enteros4Decimales, valid12Enteros2Decimales, validFechaNoNull } from '@viamatica/mv3-lib-back-validaciones/build/src/utilValidations';
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';


export const getAllDepreciacionMensualActivosFijosValidate = {
    query: Joi.object().keys({
        codEmpresa           : validId('codEmpresa'),
        codGrupoActivo       : validNumeroNull('codGrupoActivo'),
        fecDesde             : validFechaDesde('fecDesde'),
        fecHasta             : validFechaHasta('fecHasta', 'fecDesde'),
        depreciacionPosterior: validOpciones("depreciacionPosterior", ['S', 'N'],'S(Si) - N(No)'),
        order                : validTextoEmpty('order', 4),
        orderBy              : validTextoEmpty('orderBy', 50),
        limit                : validNumero('limit'),
        offset               : validNumero('offset')
    })
};

export const bodyArrObjActivoFijo = {
    codActivoFijo           : validId("codActivoFijo"), 
    depAcumuladaPosterior   : customValidDecimal10Ent4Dec('depAcumuladaPosterior'),
    valorResidualPosterior   : customValidDecimal10Ent4Dec('valorResidualPosterior'),
}

export const depreciacionMensualActivoFijoValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        arrObjActivoFijo : Joi.array().items(bodyArrObjActivoFijo)
            .required().messages({'any.required' : `"arrObjActivoFijo" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};

export const getDepreciacionMensualActivoFijoValidate = {
    query: Joi.object().keys({
        codEmpresa           : validId('codEmpresa'),
        valorActivo          : customValidDecimal10Ent4Dec('valorActivo'),
        fecAdquisicion       : validFechaNoNull('fecAdquisicion'),
        fecUltimaDepreciacion: validFechaNoNull('fecUltimaDepreciacion'),
        porcDepreciacion     : customValidPorcentaje('porcDepreciacion')
    })
};