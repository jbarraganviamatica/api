import { 
    customValidDecimal12Ent2Dec,
    validFechaDesde, 
    validFechaHasta, 
    validFechaNoNull, 
    validId, 
    validIdNull, 
    validNumero, 
    validOpciones, 
    validTextoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";
import { 
    formaPagoModelValidate, 
    validarErroresArrObjFormaPago
} from "./validationsFormaPago";

export const getAllPagosAbonosValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda', 50),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5'], '3 (Proveedor), 5 (Empleado)'),
        codBeneficiario   : validIdNull('codBeneficiario'), 
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};
export const bodyActMovimiento = {
    codMovimiento    :validId('codMovimiento'),
    cuota            :validNumero('cuota'),
    numMovimiento    :validTextoEmpty('campoBusqueda', 50),
    abono            : customValidDecimal12Ent2Dec("abono"), 
    saldo            : customValidDecimal12Ent2Dec("saldo"), 
}

export const cabPagosAbonosModel = {
    codSucursal            : validNumero('codSucursal'),
    codEmpresa             : validId('codEmpresa'),
    codDepartamento        : validId('codDepartamento'),
    codBeneficiario        : validId('codBeneficiario'),
    codTipoBeneficiario    : validOpciones('codTipoBeneficiario', ['3', '5'], '3 (Proveedor), 5 (Empleado)'),
    abonoTotal             : customValidDecimal12Ent2Dec('abonoTotal'),
    fechaPago              : validFechaNoNull('fechaPago'),   
    codTipoAsiento         : validNumero('codTipoAsiento'), 
    estTipoPago            : validTextoEmpty("estTipoPago",2),
    codPaisPago            : validNumero('codPaisPago'), 
    codFormaPago           : validNumero('codFormaPago'),
    dobleTributacion       : validOpciones('dobleTributacion', ['Si', 'No'],'Si(Si) y No(No)'),
    pagoSujRetencion       : validOpciones('pagoSujRetencion', ['Si', 'No'],'Si(Si) y No(No)'),
    descripcion            : validTextoEmpty("descripcion",250),
    arrObjActMovimiento         : Joi.array().items(bodyActMovimiento)
        .required().messages({'any.required' : `codFormaPago" arrObjActMovimiento" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),    
}

export const insertPagosAbonosValidate = {
    body: Joi.object().keys({
        cabPagosAbonos:   cabPagosAbonosModel,
        arrObjFormasPago: Joi.array().items(formaPagoModelValidate)
            .required().messages({
                'any.required' : `"arrObjFormasPago" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjFormaPago(errors);
            }),
    })
};