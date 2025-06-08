import { 
    validOpciones, 
    validTextoNoEmpty, 
    validTextoEmpty, 
    validId, 
    customValidEmail,
    validNumeroMinMax, 
    validFechaNull
} from "@viamatica/mv3-lib-back-validaciones";

export const personaModel = {
    tipoIdentificacion  : validOpciones('persona.tipoIdentificacion', ['R', 'CI', 'PA', 'RN', '06'], 
        'R(RUC), CI(Cédula), PA(Pasaporte), RN(Recién nacido), 06(Identificación del exterior)'),
    numIdentificacion   : validTextoNoEmpty('persona.numIdentificacion', 15),
    razonSocial         : validTextoEmpty('persona.razonSocial', 300),
    nombreComercial     : validTextoEmpty('persona.nombreComercial', 300),
    nombres             : validTextoEmpty('persona.nombres', 300), 
    apellidos           : validTextoEmpty('persona.apellidos', 300),
    estCivil            : validOpciones('persona.estCivil', ['S', 'C', 'D', 'V', 'U', ''], 
        'S(Soltero), C(Casado), D(Divorciado), V(Viudo), U(Unión libre) y vacio'),  
    codPais             : validId('persona.codPais'),
    email               : customValidEmail('persona.email', 200),
    fechaNacimiento     : validFechaNull('persona.fechaNacimiento'),
}