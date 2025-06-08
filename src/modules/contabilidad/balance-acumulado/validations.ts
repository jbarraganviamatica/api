import { Joi } from 'express-validation';
import { 
    validId, 
    validOpciones, 
    validAnio, 
    validMes 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllBalanceAcumuladoValidate = {
    query: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        estFinanciero: validOpciones('estFinanciero', ['BG', 'EPG'], 'BG(Estado sit financiero) o EPG(Estado sit integral)'),
        periodo      : validAnio('periodo'),
        mes          : validMes('mes')
    })
};