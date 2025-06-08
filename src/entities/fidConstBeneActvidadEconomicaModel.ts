import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("fid_const_bene_actividad_economica")
export class FidConstBeneActividadEconomicaModel {
  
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

  @Column("varchar", { primary: true, name: "tipo_actividad_economica", nullable: true, length: 1 })
  tipoActividadEconomica: string | null;

  @Column("numeric", {
    name: "tipo_relacion_dependencia",
    precision: 3,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipoRelacionDependencia: number | null;

  @Column("varchar", { name: "codigo_actividad_uaf", nullable: true, length: 15 })
  codigoActividadUaf: string | null;

  @Column("varchar", { name: "codigo_actividad_sic", nullable: true, length: 15 })
  codigoActividadSic: string | null;

  @Column("varchar", { name: "situacion_laboral", nullable: true, length: 2 })
  situacionLaboral: string | null;

  @Column("varchar", { name: "act_economica_negocio", nullable: true, length: 200 })
  actEconomicaNegocio: string | null;

  @Column("varchar", { name: "cargo", nullable: true, length: 30 })
  cargo: string | null;

  @Column("varchar", { name: "act_economica_empresa", nullable: true, length: 50 })
  actEconomicaEmpresa: string | null;

  @Column("varchar", { name: "actividad_economica_principal", nullable: true, length: 50 })
  actividadEconomicaPrincipal: string | null;

  @Column("varchar", { name: "actividad_economica_secundaria", nullable: true, length: 50 })
  actividadEconomicaSecundaria: string | null;

  @Column("varchar", { name: "nom_empresa", nullable: true, length: 80 })
  nomEmpresa: string | null;

  @Column("varchar", { name: "nom_negocio", nullable: true, length: 80 })
  nomNegocio: string | null;

  @Column("numeric", {
    name: "no_trabaja",
    precision: 3,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  noTrabaja: number | null;

  @Column("numeric", {
    name: "tipo_empresa",
    precision: 3,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipoEmpresa: number | null;

  @Column("numeric", {
    name: "clase_empresa",
    precision: 3,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  claseEmpresa: number | null;

  @Column("numeric", {
    name: "cod_cargo_publico",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCargoPublico: number | null;

  @Column("numeric", {
    name: "numero_empleados",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  numeroEmpleados: number | null;

  @Column("numeric", {
    name: "numero_oficinas",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  numeroOficinas: number | null;

  @Column("numeric", {
    name: "cod_usuario_mod",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioMod: number | null;

  @Column("datetime", { name: "fec_inicio_act_laboral_ant", nullable: true })
  fecInicioActLaboralAnt: Date | null;

  @Column("datetime", { name: "fec_inicio_act_laboral_actu", nullable: true })
  fecInicioActLaboralActu: Date | null;

  @Column("datetime", { name: "fec_fin_act_laboral_ant", nullable: true })
  fecFinActLaboralAnt: Date | null;

  @Column("datetime", { name: "fec_inicio_negocio", nullable: true })
  fecInicioNegocio: Date | null;

  @Column("datetime", { name: "fec_ingreso_mod", nullable: true })
  fecIngresoMod: Date | null;

}
