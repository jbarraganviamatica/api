import {
  Column,
  Entity,
  Index,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("caj_bank_movimiento_caja_detalle")
export class CajBankMovimientoCajaDetalleModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    comment: "hace referencia al codigo de la empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "sec_movimientos_caja",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimientosCaja: number | null;

  @Column("numeric", {
    primary: true,
    name: "sec_movimiento_caja",
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimientoCaja: number | null;

  @Column("numeric", { 
    name: "cod_tipo_pago", 
    precision: 10, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codTipoPago: number | null;

  @Column("bigint", {
    name: "val_pago",
  })
  valPago: string | null;

  @Column("numeric", {
    name: "cod_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("varchar", { name: "nro_cheque", nullable: true, length: 15 })
  nroCheque: string | null;

  @Column("varchar", { name: "nro_cuenta_bancaria", nullable: true, length: 15 })
  nroCuentaBancaria: string | null;

  @Column("char", { name: "est_movimiento", nullable: true, length: 2 })
  estMovimiento: string | null;

  @Column("bigint", {
    name: "cod_mov_bancos",
    nullable: true,
  })
  codMovBancos: string | null;

  @Column("varchar", { name: "est_genera_anticipo", nullable: true, length: 1 })
  estGeneraAnticipo: string | null;

  @Column("varchar", { name: "est_entrega", nullable: true, length: 2 })
  estEntrega: string | null;

  @Column("date", { name: "fec_entrega", nullable: true })
  fecEntrega: string | null;

  @Column("varchar", { name: "dest_deposito", nullable: true, length: 2 })
  destDeposito: string | null;

  @Column("date", { name: "fec_deposito", nullable: true })
  fecDeposito: string | null;

}