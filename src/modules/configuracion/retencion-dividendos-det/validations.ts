import { customValidDecimal10Ent4Dec, validId } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";


export const getAllByCodRetencionDividendosDetValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codFraccionRetDividendo : validId('codFraccionRetDividendo'),
    })
};

export const bodyDetDividendos = {
    valorDesde        : customValidDecimal10Ent4Dec('valorDesde'),
    valorHasta        : customValidDecimal10Ent4Dec('valorHasta'),
    impFracBasico     : customValidDecimal10Ent4Dec('impFracBasico'),
    impFracExcedente  : customValidDecimal10Ent4Dec('impFracExcedente'),
};

export const bodyUpdateDetDividendos = {
    codDetFraccionRetDividendo : validId('codDetFraccionRetDividendo'),
    ...bodyDetDividendos
};