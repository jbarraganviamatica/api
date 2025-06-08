import { 
    validFechaDesde, 
    validFechaHasta, 
    validId,
    validIdNull,
    validNumero,
    validTextoEmpty,
    validTextoNoEmpty, 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllImpresionComprobanteValidate = {
    query: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        campoBusqueda    : validTextoEmpty('campoBusqueda', 100),
        codTipoMov       : validIdNull('codTipoMov'),
        codSucursal      : validIdNull('codSucursal'),
        codDepartamento  : validIdNull('codDepartamento'),
        fecEmisionDesde  : validFechaDesde('fecEmisionDesde'),
        fecEmisionHasta  : validFechaHasta('fecEmisionHasta', 'fecEmisionDesde'),
        order            : validTextoEmpty('order', 4),
        orderBy          : validTextoEmpty('orderBy', 50),
        limit            : validNumero('limit'),
        offset           : validNumero('offset')
    })
};

export const getByCodCabImpresionComprobanteValidate = {
    params: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codCabTransaccion: validTextoNoEmpty('codCabTransaccion', 18)
    })
};