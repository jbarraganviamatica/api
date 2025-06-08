import { 
    validId, 
    validIdArray, 
    validNumero, 
    validTextoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";
import { bodyDetDividendos, bodyUpdateDetDividendos } from "../retencion-dividendos-det/validations";


export const getAllRetencionDividendosValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const insertRetencionDividendosValidate = {
    body: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        anio                : validNumero('anio'),
        arrIngDividendos : Joi.array().items(bodyDetDividendos)
        .required().messages({'any.required' : `"arrIngDividendos" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),
    })
};

export const updateRetencionDividendosValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codFraccionRetDividendo : validId('codFraccionRetDividendo'),
    }),
    body: Joi.object().keys({
        anio             : validNumero('anio'),
        arrIngDividendos : Joi.array().items(bodyDetDividendos)
        .required().messages({'any.required' : `"arrIngDividendos" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),
        arrActDividendos : Joi.array().items(bodyUpdateDetDividendos)
        .required().messages({'any.required' : `"arrActDividendos" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),
        arrElimCodDetFraccionRetDividendo : Joi.array()
        .required()
        .items(validIdArray('arrElimCodDetFraccionRetDividendo'))
        .error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        }),
    })
};