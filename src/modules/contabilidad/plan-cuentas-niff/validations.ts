import { Joi } from "express-validation";
import { 
    validCheck, 
    validFechaNull, 
    validId, 
    validIdNull, 
    validNumero, 
    validNumeroMinMax, 
    validOpciones, 
    validTextoEmpty, 
    validTextoNoEmpty 
} from '@viamatica/mv3-lib-back-validaciones';

export const getAllPlanCuentaNiffValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),        
        codTipoTablaVarias      : validIdNull('codTipoTablaVarias'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const autocompleteByCuentaGrupoPlanCuentaNiffValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        campoBusqueda: validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const insertPlanCuentaNiffValidate = {
    body: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codTipoTablaVarias      : validNumeroMinMax('codTipoTablaVarias', 1, 3),
        nroCuentaLargaNiff      : validTextoEmpty('nroCuentaLargaNiff', 40),
        nomCuentaNiff           : validTextoNoEmpty('nomCuentaNiff', 100),
        tipCuentaNiff           : validOpciones('tipCuentaNiff', ['D', 'A'], 'D(Deudora) o A(Acreedora)'),
        tipNivelNiff            : validOpciones('tipNivelNiff', ['G', 'M'], 'G(Grupo) o M(Movimiento)'),
        nivelNiff               : validNumero('nivelNiff'),
        naturalezaCuenta        : validOpciones('naturalezaCuenta', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
        fecApertura             : validFechaNull('fecApertura'),
        estReportarSuper        : validCheck('estReportarSuper'),
        tipDestinoCuentaNiff    : validOpciones('tipDestinoCuentaNiff', ['BG', 'EPG', 'CO', 'FE', 'EP'], 
                                'BG(Balance General), EPG(Estado de Perdidas y Ganancias), CO(Cuentas de Orden), FE(Flujo de Efectivo), EP(Evolución de Patrimonio)')
    })
};

export const updatePlanCuentaNiffValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCuentaNiff           : validId('codCuentaNiff')
    }),
    body: Joi.object().keys({
        codTipoTablaVarias      : validNumeroMinMax('codTipoTablaVarias', 1, 3),
        nroCuentaLargaNiff      : validTextoEmpty('nroCuentaLargaNiff', 40),
        nomCuentaNiff           : validTextoNoEmpty('nomCuentaNiff', 100),
        tipCuentaNiff           : validOpciones('tipCuentaNiff', ['D', 'A'], 'D(Deudora) o A(Acreedora)'),
        tipNivelNiff            : validOpciones('tipNivelNiff', ['G', 'M'], 'G(Grupo) o M(Movimiento)'),
        nivelNiff               : validNumero('nivelNiff'),
        naturalezaCuenta        : validOpciones('naturalezaCuenta', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
        estReportarSuper        : validCheck('estReportarSuper'),
        tipDestinoCuentaNiff    : validOpciones('tipDestinoCuentaNiff', ['BG', 'EPG', 'CO', 'FE', 'EP'], 
                                'BG(Balance General), EPG(Estado de Perdidas y Ganancias), CO(Cuentas de Orden), FE(Flujo de Efectivo), EP(Evolución de Patrimonio)')
    })
};

export const deletePlanCuentaNiffValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codCuentaNiff           : validId('codCuentaNiff')
    })
};