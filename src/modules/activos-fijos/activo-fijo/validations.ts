import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validNumeroNull,
    validIdArray,
    validOpciones,
    validFechaNoNull,
    validNumeroTextoEmptyMinMax,
    validTextoNoEmpty,
    customValidDecimal10Ent4Dec,
    validTextoNoEmptyMinMax,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { bodyArrObjCaracteristicaDato } from '../modif-masiva-activos-fijos/validations';

export const getAllActivoFijoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda', 50),
        codTipoActivoFijo   : validNumeroNull('codTipoActivoFijo'),
        codGrupoActivo      : validNumeroNull('codGrupoActivo'),
        valorResidual       : validOpciones("valorResidual", ['S', 'N', ''],'S(Si) - N(No) - vacio'),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo) - I(Inactivo) - vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const darDebajaActivoFijoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codConceptosDebaja: validId('codConceptosDebaja')
    }),
    body: Joi.object().keys({
        arrObjIngActivoFijo: Joi.array()
            .required()
            .items(validIdArray('arrObjIngActivoFijo'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};

export const getByCodActivoFijoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codActivoFijo: validId('codActivoFijo')
    })
};

export const bodyInsertActivoFijo = {
    codEmpresa                : validId('codEmpresa'),
    codigo                    : validTextoEmpty('codigo',20),
    fechaAdq                  : validFechaNoNull('fechaAdq'),
    fechaUltDepreciacion      : validFechaNoNull('fechaUltDepreciacion'),
    codGrupoActivo            : validNumeroNull('codGrupoActivo'),
    factura                   : validTextoNoEmptyMinMax('factura',1,20),
    codCuentaDepreciacion     : validNumero('codCuentaDepreciacion'),
    codCuentaGasto            : validNumero('codCuentaGasto'),
    valorActivo               : customValidDecimal10Ent4Dec('valorActivo'),
    valorResidual             : customValidDecimal10Ent4Dec('valorResidual'),
    valorDepRev               : customValidDecimal10Ent4Dec('valorDepRev'),
    valorDepMensual           : customValidDecimal10Ent4Dec('valorDepMensual'),
    valorDepMensualAdq        : customValidDecimal10Ent4Dec('valorDepMensualAdq'),
    cantActivos               : validNumero('cantActivos'),
    anioVidaUtil              : validNumero('anioVidaUtil'),
    porcDepreciacion          : validNumero('porcDepreciacion'),
    codProveedor              : validNumeroNull('codProveedor'),
    codMarca                  : validNumeroNull('codMarca'),
    serie                     : validTextoEmpty('serie',30),
    codDepartamento           : validNumero('codDepartamento'),
    estActivoFijo             : validOpciones('estActivoFijo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codSucursal               : validNumero('codSucursal'),
    codModelo                 : validNumeroNull('codModelo'),
    codResponsable            : validNumeroNull('codResponsable'),
    codUsoActivo              : validNumeroNull('codUsoActivo'),
    descripcion               : validTextoNoEmpty('descripcion',250),
};

export const bodyUpdateActivoFijo = {
    codigo                    : validTextoEmpty('codigo',20),
    codMarca                  : validNumero('codMarca'),
    serie                     : validTextoEmpty('serie',30),
    codDepartamento           : validNumero('codDepartamento'),
    estActivoFijo             : validOpciones('estActivoFijo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
    codSucursal               : validNumeroNull('codSucursal'),
    codModelo                 : validNumeroNull('codModelo'),
    codResponsable            : validNumeroNull('codResponsable'),
    codUsoActivo              : validNumeroNull('codUsoActivo'),
    descripcion               : validTextoNoEmpty('descripcion',250),
};

export const insertActivoFijoValidate = {
    body: Joi.object().keys({
        ...bodyInsertActivoFijo,
        arrObjIngCaracteristicaDato : Joi.array().items(bodyArrObjCaracteristicaDato)
            .required().messages({'any.required' : `"arrObjIngCaracteristicaDato" es requerido`
            }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
            }),
    })
};

export const updateActivoFijoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codActivoFijo: validId('codActivoFijo')
    }),
    body: Joi.object().keys({
        ...bodyUpdateActivoFijo,
        arrActCaracteristicaDato : Joi.array().items(bodyArrObjCaracteristicaDato)
            .required().messages({'any.required' : `"arrActCaracteristicaDato" es requerido`
            }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
            }),
    })
};

export const deleteInactivosActivoFijoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        listaActivos        : validTextoEmpty('listaActivos', 200)
    })
};