import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxpMovimientos } from "./CxpMovimientos";

@Entity("cxp_anticipo")
export class CxpAnticipoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_proveedor",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProveedor: number;

  @Column("numeric", {
    primary: true,
    name: "cod_anticipo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codAnticipo: number;

  @Column("datetime", {
    name: "fec_anticipo",
    nullable: true,
  })
  fecAnticipo: Date | null;

  @Column("numeric", {
    name: "valor_anticipo",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorAnticipo: number | null;

  @Column("numeric", {
    name: "cod_forma_pago",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFormaPago: number | null;

  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
  })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("char", { name: "est_anticipo", nullable: true, length: 1 })
  estAnticipo: string | null;

  @Column("char", { name: "est_uso_anticipo", nullable: true, length: 1 })
  estUsoAnticipo: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true,
  })
  codCabTransaccion: string | null;

  @Column("numeric", { 
    name: "valor_usado", 
    nullable: true, 
    precision: 16, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  valorUsado: number | null;

  @Column("varchar", { name: "descripcion_ant", nullable: true, length: 250 })
  descripcionAnt: string | null;

  @Column("bigint", { 
    name: "cod_cab_transaccion_anu", 
    nullable: true, 
  })
  codCabTransaccionAnu: string | null;

  @Column("numeric", { 
    name: "cod_cuenta_transferencia", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codCuentaTransferencia: number | null;

  @Column("numeric", { 
    name: "cod_cta_anticipo", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codCtaAnticipo: number | null;

  @Column("numeric", { 
    name: "costo_transferencia", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  costoTransferencia: number | null;

  @Column("numeric", { 
    name: "cod_mov_caja", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codMovCaja: number | null;

  @Column("varchar", { name: "cod_cab_orden_compra", nullable: true, length: 10 })
  codCabOrdenCompra: number | null;
}
