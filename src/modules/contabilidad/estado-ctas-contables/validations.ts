import { 
    validId, 
    validIdNull, 
    validFechaDesde, 
    validFechaHasta, 
    validCheck 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllEstadoCtasContablesValidate = {
    query: Joi.object().keys({
        codEmpresa             : validId('codEmpresa'),
        codCuenta              : validIdNull('codCuenta'), 
        fecDesde               : validFechaDesde('fecDesde'),
        fecHasta               : validFechaHasta('fecHasta', 'fecDesde'),
        codTipoMov             : validIdNull('codTipoMov'),
        codSucursal            : validIdNull('codSucursal'),
        mostrarAsientosManuales: validCheck('mostarAsientosManuales')
    })
};