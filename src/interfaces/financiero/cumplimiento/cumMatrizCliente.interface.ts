import { PersonaFidunegocioProcesoInterface } from "../../seguridad/persona.interface";
import { VtsFidunegocioClienteIngresarInterface } from "../../ventas/vtsPersonaCliente.interface";
import { CumMatrizControlesProcesoInterface } from "./cumMatrizControles.interface";
import { CumMatrizDetalleProcesoInterface } from "./cumMatrizDetalle.interface";
import { CumMatrizEmpleadoDetalleProcesoInterface } from "./cumMatrizEmpleadoDetalle.interface";

export interface CumMatrizClienteGetAllInterface {
    codMatriz               : number | string;
    codCliente              : number | string;
    codNegocioFiduciario    : number | string;
    numIdentificacion       : string;
    estado                  : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface CumMatrizClienteProcesoInterface {
    codMatriz?: number;
    nombreRazonSocial: string;
    tipoIdentificacion: string;
    numIdentificacion: string;
    codTipoEstructura: number;
    codTipoFideicomiso: number;
    fecConstitucion: Date;
    nomBeneficiario: string;
    tipoIdentificacionBeneficiario: string;
    numIdentificacionBeneficiario: string;
    codTipoEstructuraBeneficiario: number;
    codNegocioFiduciario: number;
    codEmpresa: number;
    estado: string;
    calificacionRiesgoSinControles: number;
    valoracionControlesAplicados: number;
    justificacionAlerta: string;
    calificacionRiesgoConControles: number;
    codProcedimientoRecomendado: number;
    ingresoMensual: number;
    numeroAccionistas: number;
    numeroAccionistasRepLegal: number;
    numeroRepLegal: number;
    codPersona: number;
    codCliente: number;
}

export interface CumMatrizClienteInsertInterface {
    persona: PersonaFidunegocioProcesoInterface;
    cliente: ClienteFiduInterface;
    matrizCliente: MatrizClienteInterface;
    infEconomica: InformacionEconomicaInterface;
    arrObjDetalleMatriz: CumMatrizDetalleProcesoInterface[];
    arrObjControlMatriz: ArrObjControlMatrizInterface[];
}

export interface InformacionEconomicaInterface extends CumMatrizEmpleadoDetalleProcesoInterface{
}

export interface ArrObjControlMatrizInterface  extends CumMatrizControlesProcesoInterface{
    isInserted: boolean
}

export interface ClienteFiduInterface extends VtsFidunegocioClienteIngresarInterface{
    codCliente: number;
}

export interface MatrizClienteInterface {
    codCliente: number;
    codTipoEstructura: number;
    codTipoFideicomiso: number;
    fecConstitucion: Date;
    tipoIdentificacionBeneficiario: string;
    numIdentificacionBeneficiario: string;
    codTipoEstructuraBeneficiario: number;
    codNegocioFiduciario: number;
    estado: string;
    calificacionRiesgoSinControles: number;
    valoracionControlesAplicados: number;
    justificacionAlerta: string;
    calificacionRiesgoConControles: number;
    codProcedimientoRecomendado: number;
    ingresoMensual: number;
    numeroAccionistas: number;
    numeroAccionistasRepLegal: number;
    numeroRepLegal: number;
    codNivelRiesgoSinControles: number;
    codProcedimientoRecomendadoSinControles: number;
    codValoracionControlesAplicados: number;
    codNivelRiesgoConControles: number;
}

export interface CumMatrizClienteUpdateInterface {
    persona: PersonaFidunegocioProcesoInterface;
    cliente: ClienteFiduInterface;
    matrizCliente: MatrizClienteInterface;
    infEconomica: InformacionEconomicaInterface;
    arrObjIngDetalleMatriz: CumMatrizDetalleProcesoInterface[];
    arrObjActDetalleMatriz: CumMatrizDetalleProcesoInterface[];
    arrObjElimDetalleMatriz: ArrObjElimDetalleMatrizInterface[];
    arrObjIngControlMatriz: ArrObjControlMatrizInterface[];
    arrObjActControlMatriz: ArrObjControlMatrizInterface[];
    arrObjElimControlMatriz: number[]
}

export interface ArrObjElimDetalleMatrizInterface {
    codSeccion: number;
    secDetalle: number;
}

export interface ActividadEconomicaClavesInterfae{
    codEmpresa: number;
    codPersona: number;
    tipoIdentificacion: string
}