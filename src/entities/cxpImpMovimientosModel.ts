import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxpMovimientos } from "./CxpMovimientos";

@Index("R_116", ["codEmpresa", "codMovimiento"], {})
@Index("XIF1CXP_IMP_MOVIMIENTOS", ["codEmpresa"], {})
@Index("XIF2CXP_IMP_MOVIMIENTOS", ["codEmpresa", "codMovimiento"], {})
@Index("XIF3CXP_IMP_MOVIMIENTOS", ["codEmpresa", "codTipoImpuesto"], {})
@Index(
  "XPKCXP_IMP_MOVIMIENTOS",
  ["codEmpresa", "secImpFactura", "codMovimiento"],
  { unique: true }
)
@Entity("cxp_imp_movimientos")
export class CxpImpMovimientosModel {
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
    name: "sec_imp_factura",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secImpFactura: number;

  @Column("numeric", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMovimiento: number;

  @Column("numeric", {
    name: "cod_tipo_impuesto",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoImpuesto: number | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("numeric", {
    name: "cod_impuesto",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codImpuesto: number | null;

  @Column("numeric", {
    name: "valor_base",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorBase: number | null;

  @Column("numeric", {
    name: "porcentaje",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcentaje: number | null;

  @Column("numeric", { 
    name: "valor", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  valor: number | null;

  // @ManyToOne(
  //   () => CxpMovimientos,
  //   (cxpMovimientos) => cxpMovimientos.cxpImpMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_movimiento", referencedColumnName: "codMovimiento" },
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  // ])
  // cxpMovimientos: CxpMovimientos;
}
