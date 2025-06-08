import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cxp_mov_pagos")
export class CxpMovPagosModel {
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
    name: "sec_mov_pago",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secMovPago: number | null;

  @Column("numeric", {
    name: "cod_forma_pago",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codFormaPago: number | null;

  @Column("numeric", {
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMovimiento: number | null;

  @Column("numeric", {
    name: "cod_anticipo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codAnticipo: number | null;

  @Column("numeric", {
    name: "valor_uso_anticipo",
    precision: 9,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorUsoAnticipo: number | null;
}
