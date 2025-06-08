import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index(
  "idx_ats_retencion",
  ["codEmpresa", "codFormaPago", "numDocRelacionado"],
  {}
)
@Index("idx_forma_pago", ["codEmpresa", "codFormaPago"], {})
@Index("idx_retencion", ["codEmpresa", "codBanco"], {})
@Index("XIF1CXC_DET_CANCELACION", ["codEmpresa", "codCabCancelacion"], {})
@Index(
  "XIF2CXC_DET_CANCELACION",
  ["codEmpresa", "codDocCobrar", "secCuota"],
  {}
)
@Index("XIF3CXC_DET_CANCELACION", ["codEmpresa", "codDocCobrar"], {})
@Index(
  "XPKCXC_DET_CANCELACION",
  ["codEmpresa", "codCabCancelacion", "codDetCancelacion"],
  { unique: true }
)
@Entity("cxc_det_cancelacion")
export class CxcDetCancelacionModel {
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
    name: "cod_cab_cancelacion"
  })
  codCabCancelacion: string;

  @Column("numeric", {
    primary: true,
    name: "cod_det_cancelacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetCancelacion: number;

  @Column("numeric", {
    name: "cod_pago",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPago: number | null;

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
    name: "cod_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("varchar", { name: "num_documento", nullable: true, length: 18 })
  numDocumento: string | null;

  @Column("numeric", { 
    primary: true, 
    name: "saldo", 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  saldo: number;

  @Column("bigint", {
    name: "cod_doc_cobrar",
    nullable: true
  })
  codDocCobrar: string | null;

  @Column("numeric", {
    name: "sec_cuota",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secCuota: number | null;

  @Column("char", { name: "cod_forma_pago", nullable: true, length: 18 })
  codFormaPago: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("date", { name: "fec_documento", nullable: true })
  fecDocumento: string | null;

  @Column("varchar", {
    name: "est_documento",
    nullable: true,
    comment:
      "Este campo se utiliza para marcar con D a los cheques que fueron enviados al Blindado",
    length: 1,
  })
  estDocumento: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("varchar", {
    name: "num_doc_relacionado",
    nullable: true,
    length: 18,
  })
  numDocRelacionado: string | null;

  @Column("numeric", {
    name: "base_impuesto",
    nullable: true,
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  baseImpuesto: number | null;

  @Column("bigint", {
    name: "cod_cxc_generado",
    nullable: true
  })
  codCxcGenerado: string | null;

  @Column("varchar", { name: "num_voucher", nullable: true, length: 18 })
  numVoucher: string | null;

  @Column("varchar", { name: "cod_autorizador", nullable: true, length: 18 })
  codAutorizador: string | null;

  @Column("varchar", { name: "num_identificacion", nullable: true, length: 13 })
  numIdentificacion: string | null;

  @Column("varchar", { name: "num_autorizacion", nullable: true, length: 18 })
  numAutorizacion: string | null;

  @Column("varchar", { name: "industria", nullable: true, length: 100 })
  industria: string | null;

  @Column("varchar", { name: "tipo_documento", nullable: true, length: 100 })
  tipoDocumento: string | null;

  @Column("varchar", { name: "nom_titular", nullable: true, length: 100 })
  nomTitular: string | null;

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

  @Column("varchar", { name: "num_cuenta", nullable: true, length: 18 })
  numCuenta: string | null;

  @Column("varchar", {
    name: "tipo_pago_tarjeta",
    nullable: true,
    comment: "DIF:Diferido COR:Corriente",
    length: 3,
  })
  tipoPagoTarjeta: string | null;

  @Column("bigint", {
    name: "cod_cab_blindado",
    nullable: true
  })
  codCabBlindado: string | null;
}
