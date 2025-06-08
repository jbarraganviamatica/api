import { 
    validTextoEmpty, 
    validId,
    validTextoNoEmpty,
    validOpciones,
    customValidEmail,
    validFechaNull
} from "@viamatica/mv3-lib-back-validaciones";

export const personaModel = {
    nombres           : validTextoEmpty('nombres', 300),      
	apellidos         : validTextoEmpty('apellidos', 300),
	estCivil          : validOpciones('estCivil', ['S', 'C', 'D', 'V', 'U'], 
                        'S(Soltero), C(Casado), D(Divorciado), V(Viudo), U(Unión libre)'),
	nombreComercial   : validTextoEmpty('nombreComercial', 300),
	razonSocial       : validTextoEmpty('razonSocial', 300),
	codPais           : validId('codPais'),
	email             : customValidEmail('email', 200),
    fechaNacimiento   : validFechaNull('fechaNacimiento'),
	tipoIdentificacion: validOpciones('tipoIdentificacion', ['R', 'CI', 'PA', 'RN', '06'], 
        'R(RUC), CI(Cédula), PA(Pasaporte), RN(Recién nacido), 06(Identificación del exterior)'),
	numIdentificacion : validTextoNoEmpty('numIdentificacion', 15),
    tipoSujeto        : validOpciones('persona.tipoSujeto', ['N', 'J'], 'N(Natural), J(Jurídico)'),
}