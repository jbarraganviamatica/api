import { 
    validId, 
    validTextoEmpty, 
    validOpciones, 
    validIdNull, 
    validFechaDesde, 
    validFechaHasta, 
    validNumero 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";

export const getAllPagoProveedorAprobadoValidate = {
    query: Joi.object().keys({
        codEmpresa      : validId('codEmpresa'),
        numMovimiento   : validTextoEmpty('numMovimiento', 54),
        tipoBeneficiario: validOpciones('tipoBeneficiario', ['P', 'E', ''], 'P(Proveedor), E(Empleado) o vacío'),
        codProveedor    : validIdNull('codProveedor'),
        codEmpleado     : validIdNull('codEmpleado'),
        tipoFecha       : validOpciones('tipoFecha', ['D', 'I', 'V'], 'D(Documento), I(Ingreso) o V(Vencimiento)'),
        fecDesde        : validFechaDesde('fecDesde'),
        fecHasta        : validFechaHasta('fecHasta', 'fecDesde'),
        orderBy         : validTextoEmpty('orderBy', 50),
        order           : validTextoEmpty('order', 4),
        limit           : validNumero('limit'),
        offset          : validNumero('offset')
    })
};

const detMovimientos = {
    codMovimiento: validId('codMovimiento'),
    secCuota     : validId('secCuota')
};

export const denegarPagoProveedorAprobadoValidate = {
    body: Joi.object().keys({
        codEmpresa : validId('codEmpresa'),
        movimientos: Joi.array().items(detMovimientos)
            .required().messages({
                'any.required' : `"movimientos" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            })   
    })
};