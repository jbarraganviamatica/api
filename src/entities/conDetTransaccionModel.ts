import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { ConCabTransaccion } from "./ConCabTransaccion";
// import { ConPlanCuenta } from "./ConPlanCuenta";
// import { ConDetTransaccionDivisa } from "./ConDetTransaccionDivisa";

// @Index("XIF2CON_DET_TRANSACCION", ["codEmpresa", "codCabTransaccion"], {})
// @Index("XIF3CON_DET_TRANSACCION", ["codCuenta", "codEmpresa"], {})
// @Index(
//   "XPKCON_DET_TRANSACCION",
//   ["secDetTransaccion", "codEmpresa", "codCabTransaccion"],
//   { unique: true }
// )
@Entity("con_det_transaccion")
export class ConDetTransaccionModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_transaccion"
  })
  codCabTransaccion: string;

  @Column("numeric", {
    primary: true,
    name: "sec_det_transaccion",
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetTransaccion: number;

  @Column("varchar", { name: "tip_transaccion", nullable: true, length: 1 })
  tipTransaccion: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    name: "val_moneda_local_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaLocalDebito: number | null;

  @Column("numeric", {
    name: "val_moneda_local_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaLocalCredito: number | null;

  @Column("numeric", {
    name: "val_moneda_foranea_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaForaneaDebito: number | null;

  @Column("numeric", {
    name: "val_moneda_foranea_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaForaneaCredito: number | null;

  @Column("varchar", { name: "txt_detalle", nullable: true, length: 300 })
  txtDetalle: string | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idProcesoSync: number | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  @Column("numeric", {
    name: "cod_centro_costo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCentroCosto: number | null;

  @Column("numeric", {
    name: "est_deducible",
    nullable: true,
    precision: 1,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estDeducible: number | null;

  // @ManyToOne(
  //   () => ConCabTransaccion,
  //   (conCabTransaccion) => conCabTransaccion.conDetTransaccions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_transaccion", referencedColumnName: "codCabTransaccion" },
  // ])
  // conCabTransaccion: ConCabTransaccion;

  // @ManyToOne(
  //   () => ConPlanCuenta,
  //   (conPlanCuenta) => conPlanCuenta.conDetTransaccions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cuenta", referencedColumnName: "codCuenta" },
  // ])
  // conPlanCuenta: ConPlanCuenta;

  // @OneToOne(
  //   () => ConDetTransaccionDivisa,
  //   (conDetTransaccionDivisa) => conDetTransaccionDivisa.conDetTransaccion
  // )
  // conDetTransaccionDivisa: ConDetTransaccionDivisa;
}
