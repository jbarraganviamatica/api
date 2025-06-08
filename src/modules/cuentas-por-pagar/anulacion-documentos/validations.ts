import { 
    validCheck,
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
    validTextoNoEmpty
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllAnulacionDocumentosValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5', ''], '3 (Proveedor), 5 (Empleado) y vacio'),
        tipoComprobante   : validTextoEmpty('tipoComprobante',4),
        tipoDocumento     : validOpciones('tipoDocumento', ['F', 'N', ''], 'F(Fiscal), N(No Fiscal) y vacio'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        estadoMov         : validOpciones('estadoMov', ['A', 'I'], 'A(Activo), I(Anulado)'),
        chkRetencion      : validCheck('chkRetencion'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getByCodMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    })
};

export const anularDocumentoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    })
};