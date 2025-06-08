import { Joi } from 'express-validation';
import { 
    validId, 
    validFechaDesde, 
    validFechaHasta,
    validOpciones 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllEstCtasOrdenValidate = {
    query: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        fecDesde   : validFechaDesde('fecDesde'),
        fecHasta   : validFechaHasta('fecHasta', 'fecDesde'),
        tipoBalance: validOpciones('tipoBalance', ['MOV', 'COM', 'SN'], 'MOV(Cuentas con movimiento), COM(Completo) o SN(Sin niveles)'),
        codUsuario : validId('codUsuario')
    })
};