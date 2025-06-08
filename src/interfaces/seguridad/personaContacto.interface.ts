export interface PersonaContactoProcesoInterface {
    secContacto?: number;
    nombre      : string;
    telfDirecto : string;
    cargo       : string;
    celular     : string;
    email       : string;
}

export interface PersonaContactoInsertInterface {
    codPersona           : number;
    arrObjPersonaContacto: PersonaContactoProcesoInterface[];
}

export interface PersonaContactoHardDeleteInterface {
    codPersona      : number;
    listaSecContacto: string;
}