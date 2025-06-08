import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxpAbonoCuota } from "./CxpAbonoCuota";
// import { CxpMovimientos } from "./CxpMovimientos";
// import { CxpCuotaMovimientoDivisas } from "./CxpCuotaMovimientoDivisas";

@Index(
  "fk_cxp_cuota_movimiento_cxp_movimientos1_idx",
  ["codEmpresa", "codMovimiento"],
  {}
)
@Entity("cxp_cuota_movimiento")
export class CxpCuotaMovimientoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "sec_cuota",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secCuota: number;

  @Column("numeric", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMovimiento: number;

  @Column("numeric", {
    name: "valor_cuota",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorCuota: number | null;

  @Column("numeric", { 
    name: "abono", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  abono: number | null;

  @Column("numeric", { 
    name: "saldo", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  saldo: number | null;

  @Column("datetime", { name: "fec_vencimiento", nullable: true })
  fecVencimiento: Date | null;

  @Column("char", { name: "est_cuota", nullable: true, length: 1 })
  estCuota: string | null;

  @Column("char", { name: "est_pago_cuota", nullable: true, length: 1 })
  estPagoCuota: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("char", { name: "tipo_cuota", nullable: true, length: 1 })
  tipoCuota: string | null;

  @Column("numeric", {
    name: "porcentaje",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcentaje: number | null;

  @Column("char", { name: "est_aprobacion", nullable: true, length: 3 })
  estAprobacion: string | null;

  // @OneToMany(
  //   () => CxpAbonoCuota,
  //   (cxpAbonoCuota) => cxpAbonoCuota.cxpCuotaMovimiento
  // )
  // cxpAbonoCuotas: CxpAbonoCuota[];

  // @ManyToOne(
  //   () => CxpMovimientos,
  //   (cxpMovimientos) => cxpMovimientos.cxpCuotaMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_movimiento", referencedColumnName: "codMovimiento" },
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  // ])
  // cxpMovimientos: CxpMovimientos;

  // @OneToMany(
  //   () => CxpCuotaMovimientoDivisas,
  //   (cxpCuotaMovimientoDivisas) => cxpCuotaMovimientoDivisas.cxpCuotaMovimiento
  // )
  // cxpCuotaMovimientoDivisas: CxpCuotaMovimientoDivisas[];
}
