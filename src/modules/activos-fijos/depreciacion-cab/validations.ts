import {
    validFechaDesde,
    validFechaHasta,
    validFechaNull,
    validId,
    validIdNull,
    validNumero,
    validOpciones,
    validTextoEmpty,
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";

export const getAllDepreciacionCabValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
        codGrupoActivo      : validIdNull('codGrupoActivo'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        fecUltDepreciacion  : validFechaNull('fecUltDepreciacion'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const anularDepreciacionValidate = {
    params: Joi.object().keys({
        codEmpresa         : validId('codEmpresa'),
        codCabDepreciacion : validId('codCabDepreciacion'),
    })   
};