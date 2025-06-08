import { Column, Entity, Index, OneToMany } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

// import { CajBankCaja } from "./CajBankCaja";
// import { CajBankDetPlantilla } from "./CajBankDetPlantilla";
// import { ConAcumulacionCtasGrupo } from "./ConAcumulacionCtasGrupo";
// import { ConAcumulacionSaldosCuentas } from "./ConAcumulacionSaldosCuentas";
// import { ConDetMayorizacionPool } from "./ConDetMayorizacionPool";
// import { ConDetPlantilla } from "./ConDetPlantilla";
// import { ConDetTransaccion } from "./ConDetTransaccion";
// import { ConNiffPlan } from "./ConNiffPlan";
// import { SegBancoConPlanCuenta } from "./SegBancoConPlanCuenta";

@Index("cod_cuenta", ["codCuenta"], {})
@Index("cod_empresa", ["codEmpresa", "codCuenta"], {})
@Index("cod_empresa_2", ["codEmpresa"], {})
@Index("padre", ["codEmpresa", "padre"], {})
@Index("XPKCON_PLAN_CUENTA", ["codCuenta", "codEmpresa"], { unique: true })
@Entity("con_plan_cuenta")
export class ConPlanCuentaModel {
  @Column("numeric", {
    primary: true,
    name: "cod_cuenta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("varchar", { name: "nom_cuenta", nullable: true, length: 100 })
  nomCuenta: string | null;

  @Column("varchar", { name: "tip_cuenta", nullable: true, length: 1 })
  tipCuenta: string | null;

  @Column("varchar", { name: "tip_nivel", nullable: true, length: 1 })
  tipNivel: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "nivel",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
    })
  nivel: number;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("varchar", { name: "tip_destino_cuenta", nullable: true, length: 3 })
  tipDestinoCuenta: string | null;

  @Column("char", {
    name: "naturaleza_cuenta",
    nullable: true,
    comment: "I:Ingreso E:Egreso para cuentas de EPG",
    length: 1,
  })
  naturalezaCuenta: string | null;

  @Column("varchar", { name: "nro_cuenta_larga", nullable: true, length: 40 })
  nroCuentaLarga: string;

  @Column("date", { name: "fec_apertura", nullable: true })
  fecApertura: string | null;

  @Column("varchar", { name: "est_cuenta", nullable: true, length: 1 })
  estCuenta: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number;

  @Column("numeric", { 
    name: "padre",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
    })
  padre: number;

  @Column("varchar", {
    name: "est_valid_naturaleza",
    nullable: true,
    length: 2,
  })
  estValidNaturaleza: string | null;

  @Column("varchar", { name: "est_reportar_super", nullable: true, length: 1 })
  estReportarSuper: string | null;

  @Column("varchar", { name: "est_centro_costo", nullable: true, length: 1 })
  estCentroCosto: string | null;

//   @OneToMany(() => CajBankCaja, (cajBankCaja) => cajBankCaja.conPlanCuenta)
//   cajBankCajas: CajBankCaja[];

//   @OneToMany(
//     () => CajBankDetPlantilla,
//     (cajBankDetPlantilla) => cajBankDetPlantilla.conPlanCuenta
//   )
//   cajBankDetPlantillas: CajBankDetPlantilla[];

//   @OneToMany(
//     () => ConAcumulacionCtasGrupo,
//     (conAcumulacionCtasGrupo) => conAcumulacionCtasGrupo.conPlanCuenta
//   )
//   conAcumulacionCtasGrupos: ConAcumulacionCtasGrupo[];

//   @OneToMany(
//     () => ConAcumulacionSaldosCuentas,
//     (conAcumulacionSaldosCuentas) => conAcumulacionSaldosCuentas.conPlanCuenta
//   )
//   conAcumulacionSaldosCuentas: ConAcumulacionSaldosCuentas[];

//   @OneToMany(
//     () => ConDetMayorizacionPool,
//     (conDetMayorizacionPool) => conDetMayorizacionPool.conPlanCuenta
//   )
//   conDetMayorizacionPools: ConDetMayorizacionPool[];

//   @OneToMany(
//     () => ConDetPlantilla,
//     (conDetPlantilla) => conDetPlantilla.conPlanCuenta
//   )
//   conDetPlantillas: ConDetPlantilla[];

//   @OneToMany(
//     () => ConDetTransaccion,
//     (conDetTransaccion) => conDetTransaccion.conPlanCuenta
//   )
//   conDetTransaccions: ConDetTransaccion[];

//   @OneToMany(() => ConNiffPlan, (conNiffPlan) => conNiffPlan.conPlanCuenta)
//   conNiffPlans: ConNiffPlan[];

//   @OneToMany(
//     () => SegBancoConPlanCuenta,
//     (segBancoConPlanCuenta) => segBancoConPlanCuenta.codCuenta2
//   )
//   segBancoConPlanCuentas: SegBancoConPlanCuenta[];

//   @OneToMany(
//     () => SegBancoConPlanCuenta,
//     (segBancoConPlanCuenta) => segBancoConPlanCuenta.idEmpresaCuenta2
//   )
//   segBancoConPlanCuentas2: SegBancoConPlanCuenta[];
}