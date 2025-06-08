import { 
    customValidEmailEmpty, 
    validId, 
    validNumeroTextoEmptyMinMax, 
    validTextoEmpty, 
    validTextoNoEmpty 
} from "@viamatica/mv3-lib-back-validaciones";

export const personaContactoModel = {
    nombre     : validTextoNoEmpty('nombre', 80),
    telfDirecto: validNumeroTextoEmptyMinMax('telfDirecto', 7, 15),
    celular    : validNumeroTextoEmptyMinMax('celular', 7, 15),
    cargo      : validTextoNoEmpty('cargo', 20),
    email      : customValidEmailEmpty('email', 80)
};

export const bodyArrObjIngPersonaContacto = {
    ...personaContactoModel
};

export const bodyArrObjActPersonaContacto = {
    secContacto: validId('secContacto'),
    ...personaContactoModel
};