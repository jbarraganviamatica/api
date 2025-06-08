import { 
    validId, 
    validFechaDesde, 
    validFechaHasta, 
    validNumeroTextoEmptyMinMax, 
    validCheck, 
    validNumero, 
    validTextoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";

export const getAllEstSitIntegralValidate = {
    query: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        fecDesde      : validFechaDesde('fecDesde'),
        fecHasta      : validFechaHasta('fecHasta', 'fecDesde'),
        codSucursal   : validNumero('codSucursal'),
        codCentroCosto: validNumero('codCentroCosto'),
        nivel         : validNumeroTextoEmptyMinMax('nivel', 1, 6),
        estDeducible  : validNumeroTextoEmptyMinMax('estDeducible', 1, 1),
        muestraCierre : validCheck('muestraCierre'),
        esAcumulado   : validCheck('esAcumulado'),
        paramBalance : validTextoEmpty('paramBalance',4),
        codUsuario    : validId('codUsuario')
    })
};