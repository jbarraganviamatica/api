import { 
    validId, 
    validTextoEmpty,
    validNumero,
    validOpciones,
    customValidPorcentaje,
    validIdArray
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';

export const getAllGrupoActivoValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        busqueda            : validTextoEmpty('busqueda', 50),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodGrupoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codGrupoActivo: validId('codGrupoActivo')
    })
};

export const getComboGrupoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId("codEmpresa"),
    }),
};

export const bodyInsertGrupoActivo = {
    codEmpresa                : validId('codEmpresa'),
    nomGrupoActivo            : validTextoEmpty('nomGrupoActivo',50),
    codTipoActivo              : validId('codTipoActivo'),
    abreviacion               : validTextoEmpty('abreviacion',4),
    codCuentaGasto            : validId('codCuentaGasto'),
    codCuentaDepreciacion     : validId('codCuentaDepreciacion'),
    codCuentaDadodebaja       : validId('codCuentaDadodebaja'),
    codTipoDepreciacion       : validId('codTipoDepreciacion'),
    descripcion               : validTextoEmpty('descripcion',100),
    anioVidaUtil              : validNumero('anioVidaUtil'),
    porcDepreciacion          : customValidPorcentaje('porcDepreciacion'),
    estGrupoActivo            : validOpciones('estGrupoActivo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyUpdateGrupoActivo = {
    nomGrupoActivo            : validTextoEmpty('nomGrupoActivo',50),
    codTipoActivo              : validId('codTpoActivo'),
    abreviacion               : validTextoEmpty('abreviacion',4),
    codCuentaGasto            : validId('codCuentaGasto'),
    codCuentaDepreciacion     : validId('codCuentaDepreciacion'),
    codCuentaDadodebaja       : validId('codCuentaDadodebaja'),
    codTipoDepreciacion       : validId('codTipoDepreciacion'),
    descripcion               : validTextoEmpty('descripcion',100),
    anioVidaUtil              : validNumero('anioVidaUtil'),
    porcDepreciacion          : customValidPorcentaje('porcDepreciacion'),
    estGrupoActivo            : validOpciones('estGrupoActivo', ['A', 'I'], 'A(Activo) o I(Inactivo)'),
};

export const bodyArrObjCaracteristica = {     
	codCaracteristica   : validId('codCaracteristica'),
};


export const insertGrupoActivoValidate = {
    body: Joi.object().keys({
        ...bodyInsertGrupoActivo,
        arrObjIngGrupoCaracteristica : Joi.array().items(bodyArrObjCaracteristica)
            .required().messages({'any.required' : `"arrObjIngGrupoCaracteristica" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};

export const updateGrupoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codGrupoActivo: validId('codGrupoActivo')
    }),
    body: Joi.object().keys({
        ...bodyUpdateGrupoActivo,
        arrObjIngGrupoCaracteristica : Joi.array().items(bodyArrObjCaracteristica)
            .required().messages({'any.required' : `"arrObjIngGrupoCaracteristica" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        arrElimCodSecuenciaCont: Joi.array()
            .required()
            .items(validIdArray('arrElimCodSecuenciaCont'))
            .error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
    })
};

export const deleteGrupoActivoValidate = {
    params: Joi.object().keys({
        codEmpresa: validId('codEmpresa'),
        codGrupoActivo : validId('codGrupoActivo'),
    }),
};