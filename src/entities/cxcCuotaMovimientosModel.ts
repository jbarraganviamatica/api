import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxcDocCobrar } from "./CxcDocCobrar";
// import { CxcFactCanceladas } from "./CxcFactCanceladas";

@Index("XIF1CXC_CUOTA_MOVIMIENTOS", ["codEmpresa", "codDocCobrar"], {})
@Index("XPKCXC_CUOTA_MOVIMIENTOS", ["codEmpresa", "codDocCobrar", "secCuota"], {
  unique: true,
})
@Entity("cxc_cuota_movimientos")
export class CxcCuotaMovimientosModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_doc_cobrar"
  })
  codDocCobrar: string;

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
    name: "valor_cuota",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorCuota: number | null;

  @Column("datetime", { name: "fec_vencimiento", nullable: true })
  fecVencimiento: Date | null;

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

  @Column("char", { name: "est_cuota", nullable: true, length: 3 })
  estCuota: string | null;

  @Column("char", { name: "est_pago", nullable: true, length: 3 })
  estPago: string | null;

  @Column("date", { name: "fec_ultimo_pago", nullable: true })
  fecUltimoPago: Date | null;

  @Column("numeric", {
    name: "valor_cobro_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorCobroCon: number | null;

  @Column("numeric", {
    name: "valor_interes_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorInteresCon: number | null;

  @Column("numeric", {
    name: "seguro_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  seguroCon: number | null;

  @Column("numeric", {
    name: "otros_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  otrosCon: number | null;

  @Column("numeric", {
    name: "abono_valor_cobro_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  abonoValorCobroCon: number | null;

  @Column("numeric", {
    name: "abono_valor_interes_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  abonoValorInteresCon: number | null;

  @Column("numeric", {
    name: "abono_seguro_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  abonoSeguroCon: number | null;

  @Column("numeric", {
    name: "abono_otros_con",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  abonoOtrosCon: number | null;

  @Column("numeric", {
    name: "cod_clasificacion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codClasificacion: number | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 10,
    scale: 0,
  })
  idProcesoSync: string | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  // @ManyToOne(
  //   () => CxcDocCobrar,
  //   (cxcDocCobrar) => cxcDocCobrar.cxcCuotaMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_doc_cobrar", referencedColumnName: "codDocCobrar" },
  // ])
  // cxcDocCobrar: CxcDocCobrar;

  // @OneToMany(
  //   () => CxcFactCanceladas,
  //   (cxcFactCanceladas) => cxcFactCanceladas.cxcCuotaMovimientos
  // )
  // cxcFactCanceladas: CxcFactCanceladas[];
}
