import { Joi } from "express-validation";
import { validIdNull, validNumeroNull, validFechaNoNull, validAutocomplete, customValidDecimal12Ent2Dec } from '@viamatica/mv3-lib-back-validaciones';
import {     
    validCheck,
    validFechaNull,
    validId,  
    validNumero,  
    validOpciones,  
    validTextoEmpty,  
    validTextoNoEmpty 
} from '@viamatica/mv3-lib-back-validaciones';
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";

export const getAllPlanCuentaValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        campoBusqueda   : validTextoEmpty('campoBusqueda', 150)
    })
};

export const getByCodPlanCuentaValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        campoBusqueda: validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getByCodCuentaValidate = {
    params: Joi.object().keys({
        codEmpresa         : validId('codEmpresa'),
        codCuenta          : validId('codCuenta')
    })
};

export const autocompleteCuentasValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        campoBusqueda   : validAutocomplete('campoBusqueda', 30),
    })
};

export const getComboCtaMovimientoValidate = {
    query: Joi.object().keys({  
        codEmpresa: validId('codEmpresa')
    })
};

export const getNextCuentaValidate = {
    params : Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        codPadre          : validIdNull('codPadre')
    })
};

export const getNivelValidate = {
    query : Joi.object().keys({
        codEmpresa        : validId('codEmpresa')
    })
};

export const getByNroCuentaLargaValidate = {
    params : Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        nroCuentaLarga: validTextoNoEmpty('nroCuentaLarga', 40)
    })
};

export const insertPlanCuentaValidate = {
    body: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        nroCuentaLarga    : validTextoEmpty('nroCuentaLarga', 40),
        nomCuenta         : validTextoNoEmpty('nomCuenta', 100),
        padre             : validNumero('padre'),
        tipDestinoCuenta  : validOpciones('tipDestinoCuenta', ['BG', 'EPG', 'CO'], 'BG(Balance General) o EPG(Estado Perdidas y Ganancias) o CO(Cuentas de Orden)'),
        tipCuenta         : Joi.alternatives().conditional(Joi.ref('tipDestinoCuenta'),{
            is: 'BG',
            then: validOpciones('tipCuenta', ['D', 'A'], 'D(Deudora) o A(Acreedora)'),
            otherwise : validTextoEmpty('tipCuenta',1)
        }),
        tipNivel          : validOpciones('tipNivel', ['G', 'M'], 'G(Grupo) o M(Movimiento)'),
        nivel             : validNumero('nivel'),
        naturalezaCuenta  : Joi.alternatives().conditional(Joi.ref('tipDestinoCuenta'),{
            is: 'EPG',
            then: validOpciones('naturalezaCuenta', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
            otherwise : validTextoEmpty('naturalezaCuenta',1)
        }),
        fecApertura       : validFechaNull('fecApertura'),
        estReportarSuper  : validCheck('estReportarSuper'),
        estCentroCosto    : validCheck('estCentroCosto'),
        notaBalance       : validTextoEmpty('notaBalance', 400)
    })
};

export const cargarExcelPlantillaPlanCuentaValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};

export const updatePlanCuentaValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codCuenta  : validId('codCuenta')
    }),
    body: Joi.object().keys({
        nomCuenta         : validTextoNoEmpty('nomCuenta', 100),
        tipDestinoCuenta  : validOpciones('tipDestinoCuenta', ['BG', 'EPG', 'CO'], 'BG(Balance General) o EPG(Estado Perdidas y Ganancias) o CO(Cuentas de Orden)'),
        tipCuenta         : Joi.alternatives().conditional(Joi.ref('tipDestinoCuenta'),{
            is: 'BG',
            then: validOpciones('tipCuenta', ['D', 'A'], 'D(Deudora) o A(Acreedora)'),
            otherwise : validTextoEmpty('tipCuenta',1)
        }),
        naturalezaCuenta  : Joi.alternatives().conditional(Joi.ref('tipDestinoCuenta'),{
            is: 'EPG',
            then: validOpciones('naturalezaCuenta', ['I', 'E'], 'I(Ingreso) o E(Egreso)'),
            otherwise : validTextoEmpty('naturalezaCuenta',1)
        }),
        fecApertura       : validFechaNull('fecApertura'),
        estReportarSuper  : validCheck('estReportarSuper'),
        estCentroCosto    : validCheck('estCentroCosto'),
        estCuenta         : validOpciones('estCuenta', ['A', 'I'], 'A(Activo) o I(Inactivo)')
    })
};

export const notasModel = {
    nroCuentaLarga      : validTextoEmpty('nroCuentaLarga', 40),
    notaBalance         : validTextoNoEmpty('notaBalance', 400),
    saldo               : customValidDecimal12Ent2Dec('saldo')
}

export const updateNotasValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codUsuario : validId('codUsuario')
    }),
    body: Joi.object().keys({
        fecDesdeBalance     : validFechaNoNull('fecDesdeBalance'),
        fecHastaBalance     : validFechaNoNull('fecHastaBalance'),

        arrObjIngNotas: Joi.array().items(notasModel)
        .required().messages({
            'any.required' : `"arrObjIngNotas" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),

        arrObjActNotas: Joi.array().items(notasModel)
        .required().messages({
            'any.required' : `"arrObjActNotas" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        })
    })
};

export const deletePlanCuentaValidate = {
    params: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        codCuenta  : validId('codCuenta')
    })
};