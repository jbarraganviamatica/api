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

export const getAllPagoProvSolicAprobValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        numMovimiento     : validTextoEmpty('numMovimiento', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['P', 'E'], 'P (Proveedor), E (Empleado)'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        tipoFecha         : validOpciones('tipoFecha', ['FI', 'FV'], 'FI(Fecha Ingreso), FV(Fecha Vencimiento)'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        tipoOrden         : validOpciones('tipoOrden', ['OB', 'OFD', 'OFV', ''], 'OB(Orden Beneficiario)), OFD(Orden Fecha Doc), OFV(Orden Fecha Vencimiento)'),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};
