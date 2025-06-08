export interface PersonaProcesoInterface {
    nombres           : string;      
	apellidos         : string;
	estCivil          : string; 
	nombreComercial   : string;
	razonSocial       : string;
	codPais           : number;
	email             : string;
	tipoIdentificacion: string;
	numIdentificacion : string;
	fechaNacimiento   : Date;
	estPersona		  : string;
	tipoSujeto        : string;      
}

export interface PersonaGetByCodTipoPersonaAndNumIdentifInterface {
	codEmpresa       : number;
	codTipoPersona   : number;
	numIdentificacion: string;
}

export interface PersonaFidunegocioProcesoInterface {
	codPersona    	  : number;
	tipoIdentificacion: string;
    numIdentificacion : string;
    razonSocial       : string;
    nombreComercial   : string;
    nombres           : string;
    apellidos         : string;
    estCivil          : string;
    codPais           : number;
    email             : string;
    fechaNacimiento   : string;
}