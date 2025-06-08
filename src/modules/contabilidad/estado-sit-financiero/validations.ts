import { 
    validCheck, 
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validNumeroTextoEmptyMinMax,
    validNumero,
    validTextoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllEstSitFinancieroValidate = {
    query: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        fecDesde     : validFechaDesde('fecDesde'),
        fecHasta     : validFechaHasta('fecHasta', 'fecDesde'),
        codSucursal  : validNumero('codSucursal'),
        nivel        : validNumeroTextoEmptyMinMax('nivel', 1, 6),
        muestraCierre: validCheck('muestraCierre'),
        esAcumulado  : validCheck('esAcumulado'),
        paramBalance : validTextoEmpty('paramBalance',4),
        codUsuario   : validId('codUsuario')
    })
};