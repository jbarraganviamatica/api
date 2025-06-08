import { 
    validId, 
    validTextoEmpty, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validFechaDesde, 
    validFechaHasta,
    validNumeroNull,
    validNumeroTextoNoEmptyMinMax, 
    validFechaNoNull,
    customValidDecimal12Ent2Dec,
    validTextoNoEmpty,
    validTextoBase64,
    validNumeroTextoEmptyMinMax,
    validOpcionesNumeros
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { productos } from './validationsProductos';
import { cuentas } from './validationsCuentas';
import { impuestos } from './validationsImpuestos';
import { retenciones } from './validationsRetenciones';

export const getAllDocProveedorValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5', '15'], '3 (Proveedor), 5 (Empleado) o 15 (Accionista)'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        codTipoComprobante: validIdNull('codTipoComprobante'),
        tipoFecha         : validOpciones('tipoFecha', ['FI', 'FP', 'FD', 'FV'], 'FI(Fecha ingreso), FP(Fecha pago), FD(Fecha documento) o FV(Fecha vencimiento)'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        estDocumento      : validOpciones('estDocumento', ['A', 'I', ''], 'A(Activo), I(Inactivo) o Todos)'),
        codSucursal       : validIdNull('codSucursal'),
        codBodega         : validIdNull('codBodega'),
        codFabrica        : validTextoEmpty('codFabrica', 40),
        nomProducto       : validTextoEmpty('nomProducto', 200),
        codCentroCosto    : validIdNull('codCentroCosto'),
        asientoContable   : validNumeroTextoEmptyMinMax('asientoContable', 0, 18),
        concepto          : validTextoEmpty('concepto', 200),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getAllSaldoDocProveedorValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 150),
        tipoBeneficiario    : validNumeroNull('tipoBeneficiario'),
        codBeneficiario     : validIdNull('codBeneficiario'), 
        codTipoComprobante  : validNumeroNull('codTipoComprobante'),
        estadoPagoDocumento : validOpciones('estadoPagoDocumento', ['P', 'T', ''], 'P(Pendiente), T(Total) o vacío'),
        estadoMovimiento    : validOpciones('estadoMovimiento', ['A', 'I', ''], 'A(Activo), I(Anulado) o vacío'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodMovimientoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    })
};

const cabDocProveedor = {
    codEmpresa        : validId('docProveedor.codEmpresa'),
    codTipoComprobante: validId('docProveedor.codTipoComprobante'),
    tipoBeneficiario  : validOpcionesNumeros('docProveedor.tipoBeneficiario', [3, 5, 15], '3 (Proveedor), 5 (Empleado) o 15 (Accionista)'),
    codProveedor      : validId('docProveedor.codProveedor'),
    codPersona        : validId('docProveedor.codPersona'),
    numAutorizacion   : validNumeroTextoNoEmptyMinMax('docProveedor.numAutorizacion', 1, 50),
    serie1Mov         : validNumeroTextoNoEmptyMinMax('docProveedor.serie1Mov', 1, 18),
    serie2Mov         : validNumeroTextoNoEmptyMinMax('docProveedor.serie2Mov', 1, 18),
    numMovimiento     : validNumeroTextoNoEmptyMinMax('docProveedor.numMovimiento', 1, 18),
    codMoneda         : validId('docProveedor.codMoneda'),
    codTipoSustento   : validNumero('docProveedor.codTipoSustento'),
    fecDocumento      : validFechaNoNull('docProveedor.fecDocumento'),
    fecIngreso        : validFechaNoNull('docProveedor.fecIngreso'),
    fecVencimiento    : validFechaNoNull('docProveedor.fecVencimiento'),
    estEnvioSri       : validTextoEmpty('docProveedor.estEnvioSri', 1),
    codFormaPago      : validId('docProveedor.codFormaPago'),
    codFormaPagoSri   : validId('docProveedor.codFormaPagoSri'),
    valorPagar        : customValidDecimal12Ent2Dec('docProveedor.valorPagar'),
    fecPago           : validFechaNoNull('docProveedor.fecPago'),
    concepto          : validTextoNoEmpty('docProveedor.concepto', 400),
    tipoFactura       : validOpciones('docProveedor.tipoFactura', ['I', 'S'], 'I(Inventario) o S(Servicio)'),
};

const archivosB64 = {
    factura: validTextoBase64('docProveedor.factura'),
    ride   : validTextoBase64('docProveedor.ride')
};

const asientoContable = {
    codTipoMov     : validId('asientoContable.codTipoMov'),
    codSucursal    : validId('asientoContable.codSucursal'),
    codDepartamento: validId('asientoContable.codDepartamento')
};

export const insertDocProveedorValidate = {
    body: Joi.object().keys({
        docProveedor: Joi.object().keys({
            ...cabDocProveedor
        }).required().messages({
            'any.required' : `"docProveedor" es requerido`
        }),

        archivosB64: Joi.object().keys({
            ...archivosB64
        }).required().messages({
            'any.required' : `"archivosB64" es requerido`
        }),

        asientoContable: Joi.object().keys({
            ...asientoContable
        }).required().messages({
            'any.required' : `"asientoContable" es requerido`
        }),

        codBodega: validIdNull('codBodega'),

        productos: Joi.object().keys({
            ...productos
        }).required().messages({
            'any.required' : `"productos" es requerido`
        }),

        cuentas: Joi.object().keys({
            ...cuentas
        }).required().messages({
            'any.required' : `"cuentas" es requerido`
        }),

        impuestos: Joi.object().keys({
            ...impuestos
        }).required().messages({
            'any.required' : `"impuestos" es requerido`
        }),

        retenciones: Joi.object().keys({
            ...retenciones
        }).required().messages({
            'any.required' : `"retenciones" es requerido`
        })
    })
};

export const updateDocProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    }),

    body: Joi.object().keys({
        codTipoSustento: validNumero('codTipoSustento'),
        codFormaPago   : validId('codFormaPago'),
        codFormaPagoSri: validId('codFormaPagoSri'),
        concepto       : validTextoNoEmpty('concepto', 400)
    })
};

export const anularDocProveedorValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codMovimiento: validId('codMovimiento')
    })
};