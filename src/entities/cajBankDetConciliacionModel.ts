import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CajBankCabConciliacion } from "./CajBankCabConciliacion";
// import { CajBankMovimientosBancos } from "./CajBankMovimientosBancos";

@Index("R_343", ["codEmpresa", "codCabConciliacion"], {})
@Index("R_344", ["codEmpresa", "codMovBancos"], {})
@Index(
  "XPKCAJ_BANK_DET_CONCILIACION",
  ["codDetConciliacion", "codCabConciliacion", "codEmpresa"],
  { unique: true }
)
@Entity("caj_bank_det_conciliacion")
export class CajBankDetConciliacionModel {
  @Column("numeric", {
    primary: true,
    name: "cod_det_conciliacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetConciliacion: number;

  @Column("numeric", {
    primary: true,
    name: "cod_cab_conciliacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabConciliacion: number;

  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    name: "cod_mov_bancos",
  })
  codMovBancos: string | null;

  @Column("char", { name: "tipo_rubro", nullable: true, length: 1 })
  tipoRubro: string | null;

  @Column("varchar", { name: "nom_rubro", nullable: true, length: 50 })
  nomRubro: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("numeric", {
    name: "id_naturaleza_asiento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idNaturalezaAsiento: number | null;

//   @ManyToOne(
//     () => CajBankCabConciliacion,
//     (cajBankCabConciliacion) => cajBankCabConciliacion.cajBankDetConciliacions,
//     { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
//   )
//   @JoinColumn([
//     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
//     {
//       name: "cod_cab_conciliacion",
//       referencedColumnName: "codCabConciliacion",
//     },
//   ])
//   cajBankCabConciliacion: CajBankCabConciliacion;

//   @ManyToOne(
//     () => CajBankMovimientosBancos,
//     (cajBankMovimientosBancos) =>
//       cajBankMovimientosBancos.cajBankDetConciliacions,
//     { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
//   )
//   @JoinColumn([
//     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
//     { name: "cod_mov_bancos", referencedColumnName: "codMovBancos" },
//   ])
//   cajBankMovimientosBancos: CajBankMovimientosBancos;
}