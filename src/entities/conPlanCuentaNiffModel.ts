import { Column, Entity, Index, OneToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { ConAcumulacionCtasGrupoNiff } from "./ConAcumulacionCtasGrupoNiff";

@Index("cod_cuenta_niff", ["codCuentaNiff"], {})
@Index("cod_empresa", ["codEmpresa", "codCuentaNiff"], {})
@Entity("con_plan_cuenta_niff")
export class ConPlanCuentaNiffModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta_niff",
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaNiff: number;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_tabla_varias",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoTablaVarias: number;

  @Column("varchar", { name: "nom_cuenta_niff", nullable: true, length: 500 })
  nomCuentaNiff: string | null;

  @Column("varchar", { name: "tip_cuenta_niff", nullable: true, length: 1 })
  tipCuentaNiff: string | null;

  @Column("varchar", { name: "tip_nivel_niff", nullable: true, length: 1 })
  tipNivelNiff: string | null;

  @Column("numeric", {
    name: "nivel_niff",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nivelNiff: number | null;

  @Column("varchar", { name: "nro_cuenta_corta", nullable: true, length: 40 })
  nroCuentaCorta: string | null;

  @Column("varchar", {
    name: "nro_cuenta_larga_niff",
    nullable: true,
    length: 200,
  })
  nroCuentaLargaNiff: string | null;

  @Column("varchar", {
    name: "tip_destino_cuenta_niff",
    nullable: true,
    length: 3,
  })
  tipDestinoCuentaNiff: string | null;

  @Column("varchar", { name: "est_cuenta_niff", nullable: true, length: 1 })
  estCuentaNiff: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("numeric", {
    name: "padre_niff",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  padreNiff: number | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("varchar", { name: "naturaleza_cuenta", nullable: true, length: 2 })
  naturalezaCuenta: string | null;

  @Column("varchar", {
    name: "cal_periodo_evo_patrimonio",
    nullable: true,
    length: 20,
  })
  calPeriodoEvoPatrimonio: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("date", { name: "fec_apertura", nullable: true })
  fecApertura: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("varchar", { name: "formula_act", nullable: true, length: 5000 })
  formulaAct: string | null;

  @Column("varchar", { name: "formula_ant", nullable: true, length: 5000 })
  formulaAnt: string | null;

  @Column("varchar", { name: "signo", nullable: true, length: 2 })
  signo: string | null;

  @Column("varchar", { name: "est_reportar_super", nullable: true, length: 1 })
  estReportarSuper: string | null;

  @Column("varchar", {
    name: "formula_evo_patrimonio",
    nullable: true,
    length: 5000,
  })
  formulaEvoPatrimonio: string | null;

//   @OneToOne(
//     () => ConAcumulacionCtasGrupoNiff,
//     (conAcumulacionCtasGrupoNiff) =>
//       conAcumulacionCtasGrupoNiff.conPlanCuentaNiff
//   )
//   conAcumulacionCtasGrupoNiff: ConAcumulacionCtasGrupoNiff;
}