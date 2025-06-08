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

export const getAllAprobSolicPagoValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5', ''], '3 (Proveedor), 5 (Empleado) o todos'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        tipoOrdenamiento  : validOpciones('tipoOrdenamiento', ['OB', 'OFD', 'OFV'],
         'OB (Orden por beneficiario), OBF (Orden por fecha de documento), OBV (Orden por fecha de vencimiento)'),
        codFormaPago     : validIdNull('codFormaPago'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const bodyAprobarPago = {
    codMovimiento    :validId('codMovimiento'),
    secCuota         :validNumero('secCuota'),
}

export const aprobarAprobSolicPagoValidate = {
    body: Joi.object().keys({
        codEmpresa         : validId('codEmpresa'),
        arrObjPago         : Joi.array().items(bodyAprobarPago)
            .required().messages({'any.required' : `arrObjPago es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),    
    })
};