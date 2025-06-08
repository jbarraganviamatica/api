import { 
    validId, 
    validTextoEmpty, 
    validOpciones, 
    validIdNull, 
    validFechaDesde, 
    validFechaHasta, 
    validNumero,
    validNumeroMinMax,
    customValidDecimal12Ent2Dec,
    validFechaNoNull,
    validOpcionesNumeros,
    validTextoNoEmpty
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { detPago, validarErroresArrObj } from './validationsDet';

export const getAllCxpPagoProveedorValidate = {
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

const cabPago = {
    codEmpresa              : validId('cabecera.codEmpresa'),
    codSucursal             : validId('cabecera.codSucursal'),
    codDepartamento         : validId('cabecera.codDepartamento'),
    nroTentativo            : validNumeroMinMax('cabecera.nroTentativo', 1, 999999),
    codBanco                : validId('cabecera.codBanco'),
    nroCuentaBancaria       : validNumeroMinMax('cabecera.nroCuentaBancaria', 1, 999999999999999),
    valorMovimiento         : customValidDecimal12Ent2Dec('cabecera.valorMovimiento'),
    codMoneda               : validId('cabecera.codMoneda'),
    fecMovimiento           : validFechaNoNull('cabecera.fecMovimiento'),
    codTipoMovAsiento       : validId('cabecera.codTipoMovAsiento'),
    tipoCheque              : validOpciones('cabecera.tipoCheque', ['PP', 'MV', 'ANT'], 'PP(Para Proveedor), MV(Motivos Varios), ANT(Anticipos)'),
    tipoBeneficiario        : validOpcionesNumeros('cabecera.tipoBeneficiario', [3, 5], '3(Proveedor) o 5(Empleado)'),
    codBeneficiario         : validId('cabecera.codBeneficiario'),
    codCuentaBeneficiario   : validId('cabecera.codCuentaBeneficiario'),
    paguese                 : validTextoNoEmpty('cabecera.paguese', 250),
    concepto                : validTextoNoEmpty('cabecera.concepto', 250),
    tipoPago                : validOpciones('cabecera.tipoPago', ['L', 'E'], 'L(Local) o E(Externo)'),
    esDobleTributacion      : validOpciones('cabecera.esDobleTributacion', ['S', 'N'], 'S(Si) o N(No)'),
    codPais                 : validId('cabecera.codPais'),
    esPagoExtSujetoRetencion: validOpciones('cabecera.esDobleTributacion', ['S', 'N'], 'S(Si) o N(No)'),
    codSriFormaPago         : validId('cabecera.codSriFormaPago'),
    codTipoComprobante      : validId('cabecera.codTipoComprobante')
};

export const insertPagoProveedorValidate = {
    body: Joi.object().keys({
        cabecera: Joi.object().keys({
            ...cabPago
        }).required().messages({
            'any.required' : `"cabecera" es requerido`
        }),

        detalle: Joi.array().items(detPago)
            .required().messages({
                'any.required' : `"detalle" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObj(errors);
            })        
    })
};