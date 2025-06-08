import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    validNumeroNull,
    validIdArray,
    validFechaNull
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';


export const getAllActivoFijoModificacionMasivaValidate = {
    query: Joi.object().keys({
        codEmpresa           : validId('codEmpresa'),
        codActivoFijo        : validNumeroNull('codActivoFijo'),
        codGrupoActivo       : validNumeroNull('codGrupoActivo'),
        descripcion          : validTextoEmpty('descripcion', 250),
        numFactura           : validTextoEmpty('numFactura', 20),
        codTipoActivo        : validNumeroNull('codTipoActivo'),
        fechaAdquisicion     : validFechaNull('fechaAdquisicion'),
        order                : validTextoEmpty('order', 4),
        orderBy              : validTextoEmpty('orderBy', 50),
        limit                : validNumero('limit'),
        offset               : validNumero('offset')
    })
};

export const bodyArrObjCaracteristicaDato = {
    codCaracteristica     : validNumeroNull('codCaracteristica'),
    dato                  : validTextoEmpty('dato', 50),
};

export const updateMasivoActivoFijoValidate = {
    body: Joi.object().keys({
        codEmpresa    : validId('codEmpresa'),
        serie         : validTextoEmpty('serie', 30),
        codigoAlterno : validTextoEmpty('codigoAlterno', 20),
        estado        : validOpciones('estActivoFijo', ['A', 'I', ''], 'A(Activo) o I(Inactivo) o vacio'),
        arrObjActivoFijo : Joi.array()
            .required()
            .items(validIdArray('arrObjActivoFijo'))
            .error((errors: any) => {
            return validarErroresArrObjHelper(errors);
            }),
        arrObjIngCaracteristicaDato : Joi.array().items(bodyArrObjCaracteristicaDato)
            .required().messages({'any.required' : `"arrObjIngCaracteristicaDato" es requerido`
            }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
            }),
        arrObjElimCaracteristicaDato: Joi.array()
            .required()
            .items(validIdArray('arrObjElimCaracteristicaDato'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),   
    })
};

export const updateResponsableActivoFijoValidate = {
    body: Joi.object().keys({
        codEmpresa         : validId('codEmpresa'),
        codArea            : validId('codArea'),
        codDepartamento    : validId('codDepartamento'),
        codUsuario         : validId('codUsuario'),
        arrObjActActivoFijo: Joi.array()
            .required()
            .items(validIdArray('arrObjActActivoFijo'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};