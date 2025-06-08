import { PersonaFidunegocioProcesoInterface } from "../../seguridad/persona.interface";
import { CxpProveedorFiduProcesoInterface } from "../cuentas-por-pagar/cxpProveedor.interface ";
import { CumMatrizProveedorControlesProcesoInterface } from "./cumMatrizProveedorControles.interface";
import { CumMatrizProveedorDetalleProcesoInterface } from "./cumMatrizProveedorDetalle.interface";

export interface CumMatrizProveedorGetAllInterface {
    codMatriz               : number | string;
    codProveedor            : number | string;
    estado                  : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface CumMatrizProveedorProcesoInterface {
    codMatriz?: number;
    nombreRazonSocial: string;
    tipoIdentificacion: string;
    numIdentificacion: string;
    codEmpresa: number;
    estado: string;
    calificacionRiesgoSinControles: number;
    valoracionControlesAplicados: number;
    justificacionAlerta: string;
    calificacionRiesgoConControles: number;
    codProcedimientoRecomendado: number;
    codPersona: number;
    codProveedor: number;
    codNivelRiesgoSinControles: number;
    codProcedimientoRecomendadoSinControles: number;
    codValoracionControlesAplicados: number;
    codNivelRiesgoConControles: number;
}

export interface CumMatrizProveedorInsertInterface {
    persona: PersonaFidunegocioProcesoInterface;
    proveedor: CxpProveedorFiduProcesoInterface;
    matrizProveedor: MatrizProveedorInterface;
    arrObjDetalleMatriz: CumMatrizProveedorDetalleProcesoInterface[];
    arrObjControlMatriz: ArrObjControlMatrizProvInterface[];
}

export interface MatrizProveedorInterface {
    codProveedor: number;
    estado: string;
    calificacionRiesgoSinControles: number;
    valoracionControlesAplicados: number;
    justificacionAlerta: string;
    calificacionRiesgoConControles: number;
    codProcedimientoRecomendado: number;
}

export interface ArrObjControlMatrizProvInterface  extends CumMatrizProveedorControlesProcesoInterface{
    isInserted: boolean
}

export interface CumMatrizProveedorUpdateInterface {
    persona: PersonaFidunegocioProcesoInterface;
    proveedor: CxpProveedorFiduProcesoInterface;
    matrizProveedor: MatrizProveedorInterface;
    arrObjIngDetalleMatriz: CumMatrizProveedorDetalleProcesoInterface[];
    arrObjActDetalleMatriz: CumMatrizProveedorDetalleProcesoInterface[];
    arrObjElimDetalleMatriz: ArrObjElimDetalleMatrizProvInterface[];
    arrObjIngControlMatriz: ArrObjControlMatrizProvInterface[];
    arrObjActControlMatriz: ArrObjControlMatrizProvInterface[];
    arrObjElimControlMatriz: number[]
}

export interface ArrObjElimDetalleMatrizProvInterface {
    codSeccion: number;
    secDetalle: number;
}