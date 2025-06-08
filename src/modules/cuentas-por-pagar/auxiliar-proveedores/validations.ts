import { Joi } from "express-validation";
import { validIdNull, validNumero, validTextoEmpty } from '@viamatica/mv3-lib-back-validaciones';
import { 
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validOpciones, 
} from "@viamatica/mv3-lib-back-validaciones";

export const getAllAuxiliarProveedoresValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codProveedor        : validIdNull('codProveedor'),
        porFecha            : validOpciones('porFecha', ['FI', 'FD'], 'FI(Fecha Ingreso), FD(Fecha Documento)'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        orderBy             : validTextoEmpty('orderBy', 50),
        order               : validTextoEmpty('order', 4),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};