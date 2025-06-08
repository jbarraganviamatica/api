import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cxp_abono_cuota")
export class CxpAbonoCuotaModel {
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
    name: "sec_abono",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secAbono: number | null;

  @Column("numeric", {
    primary: true,
    name: "sec_cuota",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secCuota: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMovimiento: number | null;

  @Column("numeric", {
    name: "valor_cuota",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorCuota: number | null;

  @Column("numeric", {
    name: "abono",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  abono: number | null;

  @Column("numeric", {
    name: "saldo",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  saldo: number | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransaccion: string | null;

  @Column("char", { name: "est_tipo_pago", nullable: true, length: 2 })
  estTipoPago: string | null;

  @Column("numeric", {
    name: "cod_pais_pago",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPaisPago: number | null;

  @Column("numeric", {
    name: "cod_forma_pago",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codFormaPago: number | null;

  @Column("varchar", { name: "doble_tributacion", nullable: true, length: 3 })
  dobleTributacion: string | null;

  @Column("varchar", { name: "pago_suj_retencion", nullable: true, length: 3 })
  pagoSujRetencion: string | null;

  @Column("numeric", {
    name: "sec_mov_pago",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secMovPago: number | null;

  @Column("date", {
    name: "fec_pago",
    nullable: true,
  })
  fecPago: string | null;

  @Column("bigint", {
    name: "cod_liquidacion_tarjeta",
    nullable: true
  })
  codLiquidacionTarjeta: string | null;

  @Column("varchar", { name: "descripcion_pago", nullable: true, length: 200 })
  descripcionPago: string | null;
}
