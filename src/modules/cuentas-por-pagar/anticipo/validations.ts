import { customValidDecimal12Ent2Dec, validCheck, validFechaDesde, validFechaHasta, validFechaNoNull, validId, validIdNull, validNumero, validNumeroNull, validOpciones, validTextoEmpty, validTextoNoEmpty } from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllAnticipoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda',150),
        codProveedor        : validNumeroNull('codProveedor'),
        codFormaPago        : validNumeroNull('codFormaPago'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacío'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getAllAnticipoReporteValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codProveedor        : validNumeroNull('codProveedor'),
        codFormaPago        : validNumeroNull('codFormaPago'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacío'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        saldoCero           : validCheck("saldoCero"),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodAnticipoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codAnticipo                : validId('codAnticipo')
    })
};

export const anularAnticipoValidate = {
    params: Joi.object().keys({
        codEmpresa   : validId('codEmpresa'),
        codAnticipo: validNumero('codAnticipo')        
    })
};

export const insertAnticipoValidate = {
    body: Joi.object().keys({
        codEmpresa      :  validId('codEmpresa'),
        codSucursal     :  validId('codSucursal'),
        codProveedor    :  validId('codProveedor'),
        estAnticipo     :  validOpciones('estAnticipo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
        fecAnticipo     :  validFechaNoNull('fecAnticipo'),
        descripcionAnt  :  validTextoEmpty('descripcionAnt',250),
        valorAnticipo   :  customValidDecimal12Ent2Dec('valorAnticipo'),
        codFormaPago    :  validId('codFormaPago'),
        codBanco        :  validIdNull('codBanco'),
        codMaestroBancos:  validIdNull('codMaestroBancos'),
        costoTransferencia      :  customValidDecimal12Ent2Dec('costoTransferencia'),
        codCuenta               :  validIdNull('codCuenta'),
        codDepartamento         :  validId('codDepartamento'),
        codRubro         :  validIdNull('codRubro'),
        nroVale         :  validNumeroNull('nroVale'),
        codCaja         :  validIdNull('codCaja'),
    })
}

export const getAutocompleteAnticipoValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codProveedor            : validId('codProveedor'),
        campoBusqueda           : validTextoNoEmpty('campoBusqueda', 30),
    })
};