import { 
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";

export const getAllPagoAbonoSolicAprobValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5'], '3 (Proveedor), 5 (Empleado)'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        codTipoComprobante: validIdNull('codTipoComprobante'), 
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const bodyDenegarPagoAbono = {
    codMovimiento    :validId('codMovimiento'),
    secCuota         :validNumero('secCuota'),
}

export const denegarPagoAbonoSolicAprobValidate = {
    body: Joi.object().keys({
        codEmpresa         : validId('codEmpresa'),
        arrObjPagoAbono    : Joi.array().items(bodyDenegarPagoAbono)
        .required().messages({'any.required' : `arrObjPagoAbono es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),    
    })
};