import { PersonaProcesoInterface } from '../../seguridad/persona.interface'
import { PersonaDireccionProcesoInterface } from '../../seguridad/personaDireccion.interface';
import { PersonaContactoProcesoInterface } from '../../seguridad/personaContacto.interface';
import { CxpProvAccionistaIngresarInterface } from './cxpProvAccionista.interface ';

export interface CxpProveedorGetAllInterface {
    codEmpresa        : number;
    busqueda     : string;
    numIdentificacion : string;
    telefono          : number;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface CxpProveedorIngresarInterface {
    persona                  : PersonaProcesoInterface;
    proveedor                : CxpProveedorProcesoInterface;
    arrObjIngPersonaDireccion: PersonaDireccionProcesoInterface[];
    arrObjIngPersonaContacto : PersonaContactoProcesoInterface[];
    objAccionista            : CxpProvAccionistaIngresarInterface;
}

export interface CxpProveedorProcesoInterface {
    codEmpresa                ?: number;
    codPersona                 : number;
    codTipoProveedor           : number;
    estProveedor               : string;
    codCuentaAnticipo          : number;
    codCuenta                  : number;
    codCuentaGarantia          : number;
    estTipoPago                : string;
    formaPago                  : number;
    codBanco                   : number;
    nroCuenta                  : string;
    tipoIdentificacionTitular  : string;
    codClaseProveedor          : number;
    provLocalExterior          : string;
    dobleTributacion           : string;
    pagoSujRetencion           : string;
    tipoCuenta                 : string;
    titularCuenta              : string;
    numeroIdentificacionTitular   : string;
    estDetallarDeposito?:string;
}

export interface CxpProveedorActualizarInterface {
    persona                   : PersonaProcesoInterface;
    proveedor                 : CxpProveedorProcesoInterface;
    arrObjIngPersonaDireccion : PersonaDireccionProcesoInterface[];
    arrObjActPersonaDireccion : PersonaDireccionProcesoInterface[];
    arrElimCodSecuenciaDir    : number[];
    arrObjIngPersonaContacto  : PersonaContactoProcesoInterface[];
    arrObjActPersonaContacto  : PersonaContactoProcesoInterface[];
    arrElimCodSecuenciaCont   : number[];
    objAccionista             : CxpProvAccionistaIngresarInterface;
}

export interface CxpProveedorFiduProcesoInterface {
    codProveedor               ?: number;
    codEmpresa                 : number;
    codPersona                 : number;
    codTipoProveedor           : number;
    estProveedor               : string;
    codCuenta                  : number;
}