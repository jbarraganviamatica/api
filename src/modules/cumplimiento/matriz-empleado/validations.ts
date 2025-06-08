import { 
    customValidDecimal12Ent2Dec,
    customValidDecimal12Ent2DecWithNeg,
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { personaModel } from './validationsPersona';

export const getAllMatrizEmpleadoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codEmpleado         : validIdNull('codEmpleado'),
        codMatriz           : validIdNull('codMatriz'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodMatrizValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz')
    })
};

export const objDetalleMatrizEmpleadoBody = {
    periodo                     : validTextoEmpty('detalle.periodo', 4),
    ingresoRelacionDependencia  : customValidDecimal12Ent2DecWithNeg('detalle.ingresoRelacionDependencia'),
    otrosIngresos               : customValidDecimal12Ent2DecWithNeg('detalle.otrosIngresos'),
    ingresoRelacionDependenciaConyuge: customValidDecimal12Ent2DecWithNeg('detalle.ingresoRelacionDependenciaConyuge'),
    otrosIngresosConyuge: customValidDecimal12Ent2DecWithNeg('detalle.otrosIngresosConyuge'),
    gastos: customValidDecimal12Ent2DecWithNeg('detalle.gastos'),
    totalActivos: customValidDecimal12Ent2DecWithNeg('detalle.totalActivos'),
    totalPasivos: customValidDecimal12Ent2DecWithNeg('detalle.totalPasivos'),
    ratioSolvencia: customValidDecimal12Ent2DecWithNeg('detalle.ratioSolvencia'),
    capacidadEndeudamiento: customValidDecimal12Ent2DecWithNeg('detalle.capacidadEndeudamiento'),
    ratioEndeudamiento: customValidDecimal12Ent2DecWithNeg('detalle.ratioEndeudamiento'),
    otrosIngresosMayorAIngresos: validTextoEmpty('detalle.otrosIngresosMayorAIngresos', 1),
    otrosIngresosConyugeMayorAIngresos: validTextoEmpty('detalle.otrosIngresosConyugeMayorAIngresos', 1),
    patrimonioDeclaradoExcedeProyectado: validTextoEmpty('detalle.patrimonioDeclaradoExcedeProyectado', 1),
    gastosMayorIngresos: validTextoEmpty('detalle.gastosMayorIngresos', 1)
};

export const empleadoModel = {
    codEmpresa      : validId('empleado.codEmpresa'),
    codDepartamento : validIdNull('empleado.codDepartamento'),
    codTipoSangre   : validIdNull('empleado.codTipoSangre'),
    codCargo        : validId('empleado.codCargo'),
    sueldoBasico    : customValidDecimal12Ent2Dec('empleado.sueldoBasico'),
    estEmpleado     : validOpciones('empleado.estEmpleado', ['A', 'I'], 'A(Activo) e I(Inactivo)'),
};

export const insertMatrizEmpleadoValidate = {
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validId('persona.codPersona'),
            ...personaModel,
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        empleado: Joi.object().keys({
            codEmpresa: validId('empleado.codEmpresa'),
            codEmpleado: validIdNull('empleado.codEmpleado'),
            ...empleadoModel
        }).required().messages({
            'any.required' : `"empleado" es requerido`
        }),
        arrObjDetalleMatriz: Joi.array().items(objDetalleMatrizEmpleadoBody)
            .required().messages({'any.required' : `"arrObjDetalleMatriz" es requerido`
            }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }), 
    })
};

export const updateMatrizEmpleadoValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz'),
    }),
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validId('persona.codPersona'),
            ...personaModel,
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        empleado: Joi.object().keys({
            codEmpresa: validId('empleado.codEmpresa'),
            codEmpleado: validId('empleado.codEmpleado'),
            ...empleadoModel
        }).required().messages({
            'any.required' : `"empleado" es requerido`
        }),

        arrObjIngDetalleMatriz: Joi.array().items(objDetalleMatrizEmpleadoBody)
            .required().messages({'any.required' : `"arrObjIngDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
        }),
                
        arrObjActDetalleMatriz: Joi.array().items(objDetalleMatrizEmpleadoBody)
            .required().messages({'any.required' : `"arrObjActDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
        }),
        
        arrObjElimDetalleMatriz: Joi.array()
        .required().messages({'any.required' : `"arrObjElimDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
        }),
    })
};