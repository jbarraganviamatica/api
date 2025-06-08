import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_det_depreciacion")
export class AfiDetdepreciacionModel
 {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    name: "sec_det_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetDepreciacion: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cab_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabDepreciacion: number | null;

  @Column("numeric", {
    name: "cod_activo_fijo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codActivoFijo: number | null;

  @Column("numeric", {
    name: "valor_activo",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorActivo: number | null;

  @Column("numeric", {
    name: "depreciacion_acumulada",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  depreciacionAcumulada: number | null;

  @Column("numeric", {
    name: "valor_libros",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorLibros: number | null;

  @Column("numeric", {
    name: "porcentaje_depreciacion",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcentajeDepreciacion: number | null;

  @Column("numeric", {
    name: "valor_depreciacion",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDepreciacion: number | null;

  @Column("int", {
    name: "dias_depreciacion",
    nullable: true
  })
  diasDepreciacion: number | null;

}
