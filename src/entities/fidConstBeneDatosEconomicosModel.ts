import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("fid_const_bene_datos_economicos")
export class FidConstBeneDatosEconomicosModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_persona",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPersona: number | null;
    
  @Column("char", { primary: true, name: "tipo_dato_economico", nullable: true, length: 2 })
    tipoDatoEconomico: string | null;

  @Column("numeric", {
    name: "sueldo_fijo",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  sueldoFijo: number | null;

  @Column("numeric", {
    name: "variables",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  variables: number | null;

  @Column("numeric", {
    name: "ingreso_honorarios",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  ingresoHonorarios: number | null;

  @Column("numeric", {
    name: "otros_ingresos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  otrosIngresos: number | null;

  @Column("numeric", {
    name: "ing_mes_conyuge",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  ingMesConyuge: number | null;

  @Column("numeric", {
    name: "total_activos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalActivos: number | null;

  @Column("numeric", {
    name: "total_pasivos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalPasivos: number | null;

  @Column("numeric", {
    name: "total_activos_productivos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalActivosProductivos: number | null;

  @Column("numeric", {
    name: "patrimonio",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  patrimonio: number | null;

  @Column("numeric", {
    name: "egresos_por_anio",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  egresosPorAnio: number | null;

  @Column("numeric", {
    name: "ventas_anio",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  ventasAnio: number | null;

  @Column("numeric", {
    name: "capital_suscrito_pagado",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  capitalSuscritoPagado: number | null;

  @Column("numeric", {
    name: "gastos_familiares",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  gastosFamiliares: number | null;

  @Column("numeric", {
    name: "gastos_arriendos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  gastosArriendos: number | null;

  @Column("numeric", {
    name: "costos_ventas",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  costosVentas: number | null;

  @Column("numeric", {
    name: "gastos_general_operativos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  gastosGeneralOperativos: number | null;

  @Column("numeric", {
    name: "otros_egresos",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  otrosEgresos: number | null;

  @Column("numeric", {
    name: "cod_usuario_mod",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioMod: number | null;

  @Column("varchar", { name: "detalle_otros_ingresos", nullable: true, length: 100 })
  detalleOtrosIngresos: string | null;

  @Column("varchar", { name: "detalle_otros_egresos", nullable: true, length: 100 })
  detalleOtrosEgresos: string | null;

  @Column("datetime", { name: "fec_inicio_ingresos_fijos", nullable: true })
  fecInicioIngresos_fijos: Date | null;

  @Column("datetime", { name: "fec_patrimonio", nullable: true })
  fecPatrimonio: Date | null;

  @Column("datetime", { name: "fec_datos_financieros", nullable: true })
  fecDatosFinancieros: Date | null;

  @Column("datetime", { name: "fec_ingreso_mod", nullable: true })
  fecIngresoMod: Date | null;

}
