import { 
    validTextoNoEmpty, 
    validId, 
    validTextoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";

export const personaDireccionModel = {
    codTipoDir         : validTextoNoEmpty('codTipoDir', 1),
    codProvincia       : validId('codProvincia'),
    codCanton          : validId('codCanton'),
    codParroquia       : validId('codParroquia'),
    direccion          : validTextoNoEmpty('direccion', 150),
    telefono           : validTextoEmpty('telefono', 40),
    fax                : validTextoEmpty('fax', 40),
    celular            : validTextoEmpty('celular', 40),
    direccionReferencia: validTextoEmpty('direccionReferencia', 200)
};

export const bodyArrObjIngPersonaDireccion = {
    ...personaDireccionModel
};

export const bodyArrObjActPersonaDireccion = {
    ...personaDireccionModel,
    codSecuenciaDir: validId('codSecuenciaDir'),
    codPais		   : validId('codPais')
};