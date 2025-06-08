import { Joi } from "express-validation";
import { 
    validAnio, 
    validId, 
    validMes, 
    validNumeroMinMaxHasta, 
    validOpciones 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllAnalisisHorizontalValidate = {
    query: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        estFinanciero: validOpciones('estFinanciero', ['BG', 'EPG'], 'BG(Estado sit financiero) o EPG(Estado sit integral)'),
        anioDesde    : validAnio('anioDesde'),
        anioHasta    : validNumeroMinMaxHasta('anioHasta', 'anioDesde', 9999),
        mesDesde     : validMes('mesDesde'),
        mesHasta     : validNumeroMinMaxHasta('mesHasta', 'mesDesde', 12)
    })
};