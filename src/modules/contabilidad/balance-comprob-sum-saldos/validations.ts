import { Joi } from "express-validation";
import { 
    validId, 
    validFechaDesde, 
    validFechaHasta, 
    validIdNull, 
    validCheck 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllBalanceComprobSumSaldosValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        fecHastaIni       : validFechaDesde('fecHastaIni'),
        fecHastaFin       : validFechaHasta('fecHastaFin', 'fecHastaIni'),
        codSucursal       : validIdNull('codSucursal'),
        codCentroCosto    : validIdNull('codCentroCosto'),
        nivel             : validIdNull('nivel'),
        chkNoAsientoCierre: validCheck('chkNoAsientoCierre')
    })
};