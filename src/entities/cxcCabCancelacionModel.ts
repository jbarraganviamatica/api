import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index(
  "fk_cxc_cab_cancelacion_con_cab_transaccion1_idx",
  ["codEmpresa", "codCabTransaccion"],
  {}
)
@Index(
  "fk_cxc_cab_cancelacion_cxc_cobrador1",
  ["codEmpresa", "codCobrador"],
  {}
)
@Index("idx_estadocuenta", ["codEmpresa", "codCliente"], {})
@Index("XIF2CXC_CAB_CANCELACION", ["codEmpresa", "codDocCobrar"], {})
@Index("XIF3CXC_CAB_CANCELACION", ["codEmpresa", "codCobrador"], {})
@Index("XPKCXC_CAB_CANCELACION", ["codEmpresa", "codCabCancelacion"], {
  unique: true,
})
@Entity("cxc_cab_cancelacion")
export class CxcCabCancelacionModel {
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
    name: "cod_cliente",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCliente: number | null;

  @Column("bigint", {
    name: "cod_doc_cobrar",
    nullable: true
  })
  codDocCobrar: string | null;

  @Column("numeric", {
    name: "cod_cobrador",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCobrador: number | null;

  @Column("numeric", {
    name: "cancelo",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  cancelo: number | null;

  @Column("numeric", {
    name: "valor_efectivo",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorEfectivo: number | null;

  @Column("numeric", {
    name: "saldo_notas_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoNotasCredito: number | null;

  @Column("numeric", {
    name: "valor_pagar",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorPagar: number | null;

  @Column("datetime", { name: "fec_cancelacion", nullable: true })
  fecCancelacion: Date | null;

  @Column("numeric", {
    name: "saldo_documentos",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoDocumentos: number | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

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

  @Column("char", { name: "est_cab_cancelacion", nullable: true, length: 18 })
  estCabCancelacion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransaccion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_anu",
    nullable: true
  })
  codCabTransaccionAnu: string | null;

  @Column("numeric", {
    name: "cod_sucursal",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 250 })
  descripcion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_orden",
    nullable: true
  })
  codCabTransaccionOrden: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_orden_anu",
    nullable: true
  })
  codCabTransaccionOrdenAnu: string | null;

  @Column("numeric", {
    name: "cod_caja",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCaja: number | null;

  @Column("numeric", {
    name: "cod_ruta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRuta: number | null;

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

  @Column("int", { name: "cod_cab_cierrecamion", nullable: true })
  codCabCierrecamion: number | null;

  @Column("bigint", {
    name: "cod_doc_nc_ptv",
    nullable: true,
    comment:
      "campo creado para relacionar a la nota de credito creada automaticamente desde el punto de venta",
  })
  codDocNcPtv: string | null;

  @Column("int", { name: "id_estudiante", nullable: true })
  idEstudiante: number | null;

  @Column("varchar", { name: "id_interbanco", nullable: true, length: 3 })
  idInterbanco: string | null;

  @Column("int", { name: "cod_modulo", nullable: true })
  codModulo: number | null;

  @Column("int", { name: "cod_opcion", nullable: true })
  codOpcion: number | null;

  @Column("numeric", {
    name: "cod_turno",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTurno: number | null;

  @Column("bigint", {
    name: "cod_ncc_saldofavor",
    nullable: true
  })
  codNccSaldofavor: string | null;

  @Column("numeric", {
    name: "valor_favor",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorFavor: number | null;
}
