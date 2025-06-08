import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';
// import { CajBankDetConciliacion } from "./CajBankDetConciliacion";
// import { CajBankDetMovimientosBancos } from "./CajBankDetMovimientosBancos";
// import { CajBankMaestroBancos } from "./CajBankMaestroBancos";
// import { CajBankRubroBanco } from "./CajBankRubroBanco";

@Index(
  "fk_caj_bank_movimientos_bancos_caj_bank_rubro_banco1_idx",
  ["codEmpresa", "codRubroBanco"],
  {}
)
@Index("XIF1CAJ_BANK_MOVIMIENTOS_BANCOS", ["codEmpresa"], {})
@Index(
  "XIF2CAJ_BANK_MOVIMIENTOS_BANCOS",
  ["codEmpresa", "codMaestroBancos"],
  {}
)
@Index("XPKCAJ_BANK_MOVIMIENTOS_BANCOS", ["codEmpresa", "codMovBancos"], {
  unique: true,
})
@Entity("caj_bank_movimientos_bancos")
export class CajBankMovimientosBancosModel {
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
    name: "cod_mov_bancos"
  })
  codMovBancos: string;

  @Column("numeric", {
    name: "cod_maestro_bancos",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMaestroBancos: number | null;

  @Column("numeric", {
    name: "cod_tipo_mov",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMov: number | null;

  @Column("date", { name: "fec_movimiento", nullable: true })
  fecMovimiento: string | null;

  @Column("varchar", {
    name: "nro_cuenta_bancaria",
    nullable: true,
    length: 15,
  })
  nroCuentaBancaria: string | null;

  @Column("numeric", {
    name: "cod_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("char", { name: "est_beneficiario", nullable: true, length: 1 })
  estBeneficiario: string | null;

  @Column("numeric", {
    name: "cod_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBeneficiario: number | null;

  @Column("varchar", { name: "nom_beneficiario", nullable: true, length: 250 })
  nomBeneficiario: string | null;

  @Column("numeric", {
    name: "cod_moneda",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMoneda: number | null;

  @Column("numeric", {
    name: "tipo_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipoBeneficiario: number | null;

  @Column("numeric", {
    name: "valor_movimiento",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorMovimiento: number | null;

  @Column("varchar", {
    name: "descripcion_movimiento",
    nullable: true,
    length: 250,
  })
  descripcionMovimiento: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransaccion: string | null;

  @Column("char", { name: "est_verificado", nullable: true, length: 1 })
  estVerificado: string | null;

  @Column("numeric", { name: "cod_rubro_banco", precision: 6, scale: 0 })
  codRubroBanco: number;

  @Column("char", { name: "est_cheque_dia", nullable: true, length: 1 })
  estChequeDia: string | null;

  @Column("numeric", {
    name: "cod_sucursal",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("char", { name: "valor_impuesto", nullable: true, length: 18 })
  valorImpuesto: string | null;

  @Column("numeric", {
    name: "cod_formato_cheque",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFormatoCheque: number | null;

  @Column("numeric", {
    name: "nro_actual",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroActual: number | null;

  @Column("char", { name: "est_movimiento", nullable: true, length: 1 })
  estMovimiento: string | null;

  @Column("bigint", {
    name: "num_comprobante_egreso",
    nullable: true
  })
  numComprobanteEgreso: string | null;

  @Column("varchar", {
    name: "num_papeleta_deposito",
    nullable: true,
    length: 10,
  })
  numPapeletaDeposito: string | null;

  @Column("char", { name: "tipo_cheque", nullable: true, length: 3 })
  tipoCheque: string | null;

  @Column("bigint", {
    name: "cod_asiento_efectividad",
    nullable: true
  })
  codAsientoEfectividad: string | null;

  @Column("char", { name: "est_efectividad", nullable: true, length: 1 })
  estEfectividad: string | null;

  @Column("char", { name: "est_conciliacion", nullable: true, length: 1 })
  estConciliacion: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_anu",
    nullable: true
  })
  codCabTransaccionAnu: string | null;

  @Column("varchar", { name: "nom_otros", nullable: true, length: 100 })
  nomOtros: string | null;

  @Column("numeric", {
    name: "cod_anticipo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codAnticipo: number | null;

  @Column("char", {
    name: "est_cheque",
    nullable: true,
    comment: "EM=emitido; EN=entregado",
    length: 2,
  })
  estCheque: string | null;

  @Column("varchar", { name: "num_nota", nullable: true, length: 10 })
  numNota: string | null;

  @Column("date", { name: "fecha_asignacion", nullable: true })
  fechaAsignacion: string | null;

  @Column("bigint", {
    name: "asiento_asignacion",
    nullable: true
  })
  asientoAsignacion: string | null;

  @Column("decimal", {
    name: "asiento_asignacion_anu",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  asientoAsignacionAnu: string | null;

  @Column("date", { name: "fecha_anulacion", nullable: true })
  fechaAnulacion: string | null;

  @Column("char", {
    name: "est_costo_transferencia",
    nullable: true,
    comment:
      "S = cuando este movimeinto fue creado por el costo de una transferencia de anticipo pago a proveedores",
    length: 1,
  })
  estCostoTransferencia: string | null;

  @Column("numeric", {
    name: "cod_rol_pago",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRolPago: number | null;

  @Column("varchar", {
    name: "cadena_facturas_canceladas",
    nullable: true,
    length: 200,
  })
  cadenaFacturasCanceladas: string | null;

  @Column("numeric", {
    name: "cod_modulo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModulo: number | null;

  @Column("numeric", {
    name: "cod_opcion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOpcion: number | null;

  @Column("numeric", {
    name: "cod_solicitud",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSolicitud: number | null;

  @Column("numeric", {
    name: "sec_movimientos_caja",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimientosCaja: number | null;

  @Column("numeric", {
    name: "cod_documento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDocumento: number | null;

  @Column("numeric", {
    name: "cod_turno",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTurno: number | null;

  @Column("date", { name: "fecha_entrega_cheque", nullable: true })
  fechaEntregaCheque: string | null;

  @Column("numeric", {
    name: "cod_persona",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPersona: number | null;

  // @OneToMany(
  //   () => CajBankDetConciliacion,
  //   (cajBankDetConciliacion) => cajBankDetConciliacion.cajBankMovimientosBancos
  // )
  // cajBankDetConciliacions: CajBankDetConciliacion[];

  // @OneToMany(
  //   () => CajBankDetMovimientosBancos,
  //   (cajBankDetMovimientosBancos) =>
  //     cajBankDetMovimientosBancos.cajBankMovimientosBancos
  // )
  // cajBankDetMovimientosBancos: CajBankDetMovimientosBancos[];

  // @ManyToOne(
  //   () => CajBankMaestroBancos,
  //   (cajBankMaestroBancos) => cajBankMaestroBancos.cajBankMovimientosBancos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_maestro_bancos", referencedColumnName: "codMaestroBancos" },
  // ])
  // cajBankMaestroBancos: CajBankMaestroBancos;

  // @ManyToOne(
  //   () => CajBankRubroBanco,
  //   (cajBankRubroBanco) => cajBankRubroBanco.cajBankMovimientosBancos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_rubro_banco", referencedColumnName: "codRubroBanco" },
  // ])
  // cajBankRubroBanco: CajBankRubroBanco;
}