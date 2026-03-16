import {
    validId,
    validTextoEmpty,
    validTextoNoEmpty,
    validOpciones,
    validIdNull,
    validFechaNoNull,
    validNumero,
    customValidDecimal12Ent2Dec
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

const solicitudSchema = {
    codEmpresa          : validId('solicitud.codEmpresa'),
    codTipoComprobante  : validId('solicitud.codTipoComprobante'),
    codTipoSustento     : validIdNull('solicitud.codTipoSustento'),
    codProveedor        : validIdNull('solicitud.codProveedor'),
    serie1Mov           : validTextoNoEmpty('solicitud.serie1Mov', 3),
    serie2Mov           : validTextoNoEmpty('solicitud.serie2Mov', 3),
    numMovimiento       : validTextoNoEmpty('solicitud.numMovimiento', 9),
    numAutorizacion     : validTextoEmpty('solicitud.numAutorizacion', 49),
    concepto            : validTextoNoEmpty('solicitud.concepto', 500),
    fecIngreso          : validFechaNoNull('solicitud.fecIngreso'),
    fecDocumento        : validFechaNoNull('solicitud.fecDocumento'),
    fecVencimiento      : validFechaNoNull('solicitud.fecVencimiento'),
    subtotal0           : customValidDecimal12Ent2Dec('solicitud.subtotal0'),
    subtotal12          : customValidDecimal12Ent2Dec('solicitud.subtotal12'),
    total               : customValidDecimal12Ent2Dec('solicitud.total'),
    totImpuesto         : customValidDecimal12Ent2Dec('solicitud.totImpuesto'),
    totRetencion        : customValidDecimal12Ent2Dec('solicitud.totRetencion'),
    valorPagar          : customValidDecimal12Ent2Dec('solicitud.valorPagar'),
    codValePorLiquidar  : validIdNull('solicitud.codValePorLiquidar'),
    codFormaPago        : validId('solicitud.codFormaPago'),
    estTipoFactura      : validOpciones('solicitud.estTipoFactura', ['S', 'N'], 'S(Si) o N(No)'),
    numCuota            : validNumero('solicitud.numCuota'),
    codPeriodicidadPago : validIdNull('solicitud.codPeriodicidadPago'),
    codGastosLiq        : validIdNull('solicitud.codGastosLiq'),
    codMoneda           : validId('solicitud.codMoneda'),
    nroRefFactura       : validTextoEmpty('solicitud.nroRefFactura', 50),
    cirucProveedor      : validTextoEmpty('solicitud.cirucProveedor', 20),
    fechaAutorizacion   : validTextoEmpty('solicitud.fechaAutorizacion', 20),
    rutaXml             : validTextoEmpty('solicitud.rutaXml', 500),
    rutaReader          : validTextoEmpty('solicitud.rutaReader', 500),
    tipoBeneficiario    : validOpciones('solicitud.tipoBeneficiario', ['3', '5'], '3(Proveedor) o 5(Empleado)'),
    fecPago             : validTextoEmpty('solicitud.fecPago', 20),
    codFormaPagoSri     : validIdNull('solicitud.codFormaPagoSri'),
    valor               : customValidDecimal12Ent2Dec('solicitud.valor'),
    valIce              : customValidDecimal12Ent2Dec('solicitud.valIce'),
    valIrbpnr           : customValidDecimal12Ent2Dec('solicitud.valIrbpnr'),
    codPuntoVenta       : validIdNull('solicitud.codPuntoVenta'),
    codPtoVentaLc       : validIdNull('solicitud.codPtoVentaLc'),
    hdCuentaProveedor   : validIdNull('solicitud.hdCuentaProveedor'),
    hdCuentaAntProveedor: validIdNull('solicitud.hdCuentaAntProveedor'),
    hdCodEmpleado       : validIdNull('solicitud.hdCodEmpleado'),
    hdCuentaEmpleado    : validIdNull('solicitud.hdCuentaEmpleado'),
    codCajero           : validIdNull('solicitud.codCajero'),
    codCaja             : validIdNull('solicitud.codCaja'),
    codSucursal         : validId('solicitud.codSucursal')
};

const asientoContableSchema = {
    codTipoMov     : validId('asientoContable.codTipoMov'),
    codSucursal    : validId('asientoContable.codSucursal'),
    codDepartamento: validIdNull('asientoContable.codDepartamento'),
    detalle        : Joi.array().items(
        Joi.object().keys({
            codCuenta            : validId('codCuenta'),
            valMonedaLocalDebito : customValidDecimal12Ent2Dec('valMonedaLocalDebito'),
            valMonedaLocalCredito: customValidDecimal12Ent2Dec('valMonedaLocalCredito'),
            txtDetalle           : validTextoEmpty('txtDetalle', 250),
            codCentroCosto       : validIdNull('codCentroCosto'),
            estDeducible         : validIdNull('estDeducible')
        })
    ).required().min(1).messages({
        'any.required': '"asientoContable.detalle" es requerido',
        'array.min'   : '"asientoContable.detalle" debe tener al menos 1 elemento'
    })
};

const provisionSchema = Joi.object().keys({
    codCuenta      : validId('codCuenta'),
    estadoGrabaIva : validTextoEmpty('estadoGrabaIva', 1),
    monto          : customValidDecimal12Ent2Dec('monto'),
    ice            : customValidDecimal12Ent2Dec('ice'),
    irbpnr         : customValidDecimal12Ent2Dec('irbpnr'),
    codTipoSustento: validIdNull('codTipoSustento'),
    codDeclaracion : validIdNull('codDeclaracion'),
    codRetencionFte: validIdNull('codRetencionFte'),
    codRetencionIva: validIdNull('codRetencionIva'),
    tipoPago       : validTextoEmpty('tipoPago', 5),
    codCentroCosto : validIdNull('codCentroCosto'),
    codImpuesto    : validIdNull('codImpuesto')
});

const impuestoSchema = Joi.object().keys({
    codTipoImpuesto: validId('codTipoImpuesto'),
    valorBase      : customValidDecimal12Ent2Dec('valorBase'),
    codCuenta      : validId('codCuenta'),
    porcentaje     : customValidDecimal12Ent2Dec('porcentaje'),
    codImpuesto    : validId('codImpuesto')
});

const retencionSchema = Joi.object().keys({
    numAutorizacionRet: validTextoEmpty('numAutorizacionRet', 49),
    nroSerieRetencion : validTextoEmpty('nroSerieRetencion', 20),
    codRetencion      : validId('codRetencion'),
    valorBase         : customValidDecimal12Ent2Dec('valorBase'),
    porcentaje        : customValidDecimal12Ent2Dec('porcentaje'),
    valor             : customValidDecimal12Ent2Dec('valor')
});

const cuotaSchema = Joi.object().keys({
    secCuota      : validNumero('secCuota'),
    porcentaje    : customValidDecimal12Ent2Dec('porcentaje'),
    valorCuota    : customValidDecimal12Ent2Dec('valorCuota'),
    abono         : customValidDecimal12Ent2Dec('abono'),
    saldo         : customValidDecimal12Ent2Dec('saldo'),
    fecVencimiento: validFechaNoNull('fecVencimiento'),
    estCuota      : validTextoEmpty('estCuota', 1),
    estPagoCuota  : validTextoEmpty('estPagoCuota', 1),
    codCuenta     : validIdNull('codCuenta'),
    tipoCuota     : validTextoEmpty('tipoCuota', 1)
});

export const insertSolicPagosAccionistasValidate = {
    body: Joi.object().keys({
        solicitud: Joi.object().keys({
            ...solicitudSchema
        }).required().messages({
            'any.required': '"solicitud" es requerido'
        }),

        asientoContable: Joi.object().keys({
            ...asientoContableSchema
        }).required().messages({
            'any.required': '"asientoContable" es requerido'
        }),

        provisiones: Joi.array().items(provisionSchema)
            .required().min(1).messages({
                'any.required': '"provisiones" es requerido',
                'array.min'   : '"provisiones" debe tener al menos 1 elemento'
            }),

        impuestos: Joi.array().items(impuestoSchema)
            .required().messages({
                'any.required': '"impuestos" es requerido'
            }),

        retenciones: Joi.array().items(retencionSchema)
            .required().messages({
                'any.required': '"retenciones" es requerido'
            }),

        cuotas: Joi.array().items(cuotaSchema)
            .required().messages({
                'any.required': '"cuotas" es requerido'
            })
    })
};
