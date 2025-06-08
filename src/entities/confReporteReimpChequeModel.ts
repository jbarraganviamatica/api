import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { SegBanco } from "./SegBanco";

@Entity("conf_reporte_reimp_cheque")
export class ConfReporteReimpChequeModel {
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
    name: "cod_config_reporte",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codConfigReporte: number;

  @Column("numeric", {
    primary: true,
    name: "cod_banco",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number;

  @Column("numeric", {
    name: "nro_cuenta_bancaria",
    nullable: true,
    precision: 15,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroCuentaBancaria: number | null;

  @Column("numeric", {
    name: "width_doc",
    nullable: true,
    precision: 12,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  widthDoc: number | null;

  @Column("numeric", {
    name: "height_doc",
    nullable: true,
    precision: 12,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  heightDoc: number | null;

  @Column("numeric", {
    name: "cod_font_1",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFont1: number;

  @Column("numeric", {
    name: "cod_font_2",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFont2: number;

  @Column("numeric", {
    name: "font_size_nom_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  fontSizeNomBeneficiario: number | null;

  @Column("numeric", {
    name: "font_size_valor_movimiento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  fontSizeValorMovimiento: number | null;

  @Column("numeric", {
    name: "font_size_valor_texto",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  fontSizeValorTexto: number | null;

  @Column("numeric", {
    name: "font_size_fec_movimiento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  fontSizeFecMovimiento: number | null;

  @Column("varchar", {
    name: "coordenada_x_y_nom_beneficiario",
    nullable: true,
    comment:
      "Se debe poner los valores de x y y separados por una / Ejm: 100/20",
    length: 100,
  })
  coordenadaXYNomBeneficiario: string | null;

  @Column("varchar", {
    name: "coordenada_x_y_valor_movimiento",
    nullable: true,
    comment:
      "Se debe poner los valores de x y y separados por una / Ejm: 100/20",
    length: 100,
  })
  coordenadaXYValorMovimiento: string | null;

  @Column("varchar", {
    name: "coordenada_x_y_valor_texto",
    nullable: true,
    comment:
      "Se debe poner los valores de x y y separados por una / Ejm: 100/20",
    length: 100,
  })
  coordenadaXYValorTexto: string | null;

  @Column("varchar", {
    name: "coordenada_x_y_fec_movimiento",
    nullable: true,
    comment:
      "Se debe poner los valores de x y y separados por una / Ejm: 100/20",
    length: 100,
  })
  coordenadaXYFecMovimiento: string | null;

  @Column("char", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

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

  // @ManyToOne(() => SegBanco, (segBanco) => segBanco.confReporteReimpCheques, {
  //   onDelete: "RESTRICT",
  //   onUpdate: "RESTRICT",
  // })
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_banco", referencedColumnName: "codBanco" },
  // ])
  // segBanco: SegBanco;
}
