import { Joi } from 'express-validation';
import { 
    validId, 
    validFechaDesde,
    validFechaHasta
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllEstEvoPatrimonioValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codUsuario       : validId('codUsuario'),
        fechaDesde       : validFechaDesde('fechaDesde'),
        fechaHasta       : validFechaHasta('fechaHasta', 'fechaDesde')
    })
};