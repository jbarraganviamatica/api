import { Joi } from 'express-validation';
import { 
    validFechaNoNull, 
    validId, 
    validNumeroTextoNoEmptyMinMax, 
    validTextoEmpty, 
    customValidDecimal12Ent2Dec, 
    validOpciones, 
    customValidPorcentaje, 
    validTextoNoEmpty,
    validNumero,
    validOpcionesNumeros,
    validIdNull
} from '@viamatica/mv3-lib-back-validaciones';

export const getByCodMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
        codMovimiento: validId('codMovimiento'),
    }),
};

export const insertMovimientoValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabTransaccion: validNumeroTextoNoEmptyMinMax('codCabTransaccion', 1, 18),
        codProveedor     : validId('codProveedor'),
        concepto         : validTextoEmpty('concepto', 150),
        fecDocumento     : validFechaNoNull('fecDocumento'),
        fecVencimiento   : validFechaNoNull('fecVencimiento'),
        subtotal0        : customValidDecimal12Ent2Dec('subtotal0'),
        subtotal12       : customValidDecimal12Ent2Dec('subtotal12'),
        total            : customValidDecimal12Ent2Dec('total'),
        totImpuesto      : customValidDecimal12Ent2Dec('totImpuesto'),
        totRetencion     : customValidDecimal12Ent2Dec('totRetencion'),
        valorPagar       : customValidDecimal12Ent2Dec('valorPagar'),
        estDocumento     : validOpciones('estDocumento', ['A'], 'A(Activo)'),
        codOrdenCompra   : validId('codOrdenCompra'),
        iva              : customValidPorcentaje('iva'),
        codMovimientoInv : validNumeroTextoNoEmptyMinMax('codMovimientoInv', 1, 18),
    })
};

export const updateMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    }),
    body: Joi.object().keys({
        estDocumento: validOpciones('estDocumento', ['A', 'I'], 'A(Activo) o I(Inactivo)')
    })
};

export const autocompleteMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getAutocompleteNotaCreditoValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5'], '3 (Proveedor), 5 (Empleado)'),
        codBeneficiario   : validId('codBeneficiario'), 
        campoBusqueda     : validTextoNoEmpty('campoBusqueda', 30),
    })
};

export const getMovByCodProveedorAndDocValidate = {
    query: Joi.object().keys({
        codEmpresa     : validId('codEmpresa'),
        codProveedor   : validId('codProveedor'),
        numAutorizacion: validNumeroTextoNoEmptyMinMax('numAutorizacion', 1, 50),
        serie1Mov      : validNumeroTextoNoEmptyMinMax('serie1Mov', 1, 18),
        serie2Mov      : validNumeroTextoNoEmptyMinMax('serie2Mov', 1, 18),
        numMovimiento  : validNumeroTextoNoEmptyMinMax('numMovimiento', 1, 18)
    })
};

export const insertLiqTarjCreditoValidate = {
    body: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        codCabTransaccion : validNumeroTextoNoEmptyMinMax('codCabTransaccion', 1, 18),
        codTipoComprobante: validId('codTipoComprobante'),
        secTipoMovimiento : validIdNull('secTipoMovimiento'),
        codTipoSustento   : validId('codTipoSustento'),
        codProveedor      : validId('codProveedor'),
        serie1Mov         : validNumeroTextoNoEmptyMinMax('serie1Mov', 1, 18),
        serie2Mov         : validNumeroTextoNoEmptyMinMax('serie2Mov', 1, 18),
        numMovimiento     : validNumeroTextoNoEmptyMinMax('numMovimiento', 1, 18),
        numAutorizacion   : validNumeroTextoNoEmptyMinMax('numAutorizacion', 1, 50),
        concepto          : validTextoNoEmpty('concepto', 400),
        fecDocumento      : validFechaNoNull('fecDocumento'),
        fecVencimiento    : validFechaNoNull('fecVencimiento'),
        subtotal0         : customValidDecimal12Ent2Dec('subtotal0'),
        subtotal12        : customValidDecimal12Ent2Dec('subtotal12'),
        total             : customValidDecimal12Ent2Dec('total'),
        totImpuesto       : customValidDecimal12Ent2Dec('totImpuesto'),
        totRetencion      : customValidDecimal12Ent2Dec('totRetencion'),  
        valorPagar        : customValidDecimal12Ent2Dec('valorPagar'),
        estDocumento      : validTextoNoEmpty('estDocumento', 1),
        estPagoDocumento  : validTextoNoEmpty('estPagoDocumento', 2),
        codFormaPago      : validId('codFormaPago'),
        numCuota          : validNumero('numCuota'),
        codMoneda         : validId('codMoneda'),
        rutaXml           : validTextoEmpty('rutaXml', 100),
        rutaReader        : validTextoEmpty('rutaReader', 100),
        tipoBeneficiario  : validOpcionesNumeros('tipoBeneficiario', [3, 5, 15], '3 (Proveedor), 5 (Empleado) o 15 (Accionista)'),
        fecPago           : validFechaNoNull('fecPago'),
        codBeneficiario   : validId('codBeneficiario'),
        nomBeneficiario   : validTextoNoEmpty('nomBeneficiario', 100),
        iva               : customValidPorcentaje('iva'),        
        codFormaPagoSri   : validId('codFormaPagoSri'),
    })
};