declare namespace NodeJS {
	interface Global {
		token		  : any;
		usuarioSistema: any; // TODO: Crearle una interface
		codModulo     : number;
		codOpcion     : number;
    }
}