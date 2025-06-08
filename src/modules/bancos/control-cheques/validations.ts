import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { 
    validId, 
    validNumero, 
    validOpciones, 
    validTextoEmpty,
    validIdNull,
    validFechaDesde,
    validFechaHasta,
    validNumeroTextoNoEmptyMinMax
} from "@viamatica/mv3-lib-back-validaciones";

export const getAllControlChequeValidate = {
    query: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        campoBusqueda           : validTextoEmpty('campoBusqueda', 150),
        codBanco                : validIdNull('codBanco'),
        estCheque               : validOpciones('estCheque', ['EM', 'EN', ''], 'EM(Emitido) o EN(Entregado) o vacio'),
        fechaDesde              : validFechaDesde('fechaDesde'),
        fechaHasta              : validFechaHasta('fechaHasta', 'fechaDesde'),
        order                   : validTextoEmpty('order', 4),
        orderBy                 : validTextoEmpty('orderBy', 50),
        limit                   : validNumero('limit'),
        offset                  : validNumero('offset')
    })
};

export const updateEstEmitidoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMovBancos            : validNumeroTextoNoEmptyMinMax('codMovBancos', 1, 18)
    })
};

export const updateEstEntregadoValidate = {
    body: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        arrIngCodMovBan         : Joi.array()
            .required()
            .items(validNumeroTextoNoEmptyMinMax('arrIngCodMovBan', 1, 18))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            })
    })
}; 