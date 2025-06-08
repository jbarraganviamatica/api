import { 
    validId, 
    validTextoEmpty,
    validNumero,
    customValidPorcentaje,
    validNumeroNull,
} from '@viamatica/mv3-lib-back-validaciones';
import { customValidDecimal12Ent2Dec } from '@viamatica/mv3-lib-back-validaciones/build/src/utilValidations';
import { Joi } from "express-validation";

export const getAllImpuestoRentaValidate = {
    query: Joi.object().keys({
        periodo             : validNumeroNull('periodo'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByPeriodoValidate = {
    params: Joi.object().keys({
        periodo: validId('periodo')
    })
};

export const bodyInsertImpuestoRenta = {
    periodo                  : validNumero('periodo'),
    fraccionDesde            : customValidDecimal12Ent2Dec('fraccionDesde'),
    fraccionHasta            : customValidDecimal12Ent2Dec('fraccionHasta'),
    retencionFraccionBasica  : customValidDecimal12Ent2Dec('retencionFraccionBasica'),
    retencionExcedente       : customValidPorcentaje('retencionExcedente'),
};

export const bodyUpdateImpuestoRenta = {
    fraccionDesde            : customValidDecimal12Ent2Dec('fraccionDesde'),
    fraccionHasta            : customValidDecimal12Ent2Dec('fraccionHasta'),
    retencionFraccionBasica  : customValidDecimal12Ent2Dec('retencionFraccionBasica'),
    retencionExcedente       : customValidPorcentaje('retencionExcedente'),
};

export const insertImpuestoRentaValidate = {
    body: Joi.object().keys({
        ...bodyInsertImpuestoRenta
    })
};

export const updateImpuestoRentaValidate = {
    params: Joi.object().keys({
        periodo: validId('periodo')
    }),
    body: Joi.object().keys({
        ...bodyUpdateImpuestoRenta
    })
};

export const deleteImpuestoRentaValidate = {
    params: Joi.object().keys({
        periodo: validId('periodo')
    })
};