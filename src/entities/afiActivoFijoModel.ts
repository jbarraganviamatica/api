import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_activo_fijo")
export class AfiActivoFijoModel {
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
    primary: true,
    name: "cod_activo_fijo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codActivoFijo: number | null;

  @Column("datetime", {
    name: "fecha_adq",
    nullable: true,
  })
  fechaAdq: Date | null;

  @Column("numeric", {
    name: "anio_vida_util",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  anioVidaUtil: number | null;

  @Column("numeric", {
    name: "cod_grupo_activo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codGrupoActivo: number | null;

  @Column("numeric", {
    name: "valor_activo",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorActivo: number | null;

  @Column("numeric", {
    name: "valor_dep_rev",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDepRev: number | null;

  @Column("numeric", {
    name: "valor_dep_mensual",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDepMensual: number | null;

  @Column("varchar", { name: "est_activo_fijo", nullable: true, length: 4 })
  estActivoFijo: string | null;

  @Column("numeric", {
    name: "cod_departamento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDepartamento: number | null;

  @Column("numeric", {
    name: "cod_proveedor",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProveedor: number | null;

  @Column("varchar", { name: "codigo", nullable: true, length: 20 })
  codigo: string | null;

  @Column("numeric", {
    name: "cod_responsable",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codResponsable: number | null;

  @Column("numeric", {
    name: "cod_cuenta_gasto",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaGasto: number | null;

  @Column("date", {
    name: "fecha_ult_depreciacion",
    nullable: true,
  })
  fechaUltDepreciacion: Date | null;

  @Column("numeric", {
    name: "cod_cuenta_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaDepreciacion: number | null;

  @Column("numeric", {
    name: "porc_depreciacion",
    precision: 6,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcDepreciacion: number | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 250 })
  descripcion: string | null;

  @Column("numeric", {
    name: "cod_sucursal",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("numeric", {
    name: "cod_marca",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMarca: number | null;

  @Column("numeric", {
    name: "valor_residual",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorResidual: number | null;

  @Column("numeric", {
    name: "cod_uso_activo",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsoActivo: number | null;
 
  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha ingreso",
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    comment: "DATOS DE AUDITORIA cod usuario que ingreso",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha de actualizacion del registro",
  })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha del actualizacion del registro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("numeric", {
    name: "cod_modelo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModelo: number | null;

  @Column("varchar", { name: "serie", nullable: true, length: 30 })
  serie: string | null;

  @Column("varchar", { name: "dadodebaja", nullable: true, length: 2 })
  dadodebaja: string | null;

  @Column("varchar", { name: "cod_conceptos_debaja", nullable: true, length: 4 })
  codConceptosDebaja: string | null;

  @Column("numeric", {
    name: "valor_debaja",
    precision: 15,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDebaja: number | null;

  @Column("varchar", { name: "factura", nullable: true, length: 20 })
  factura: string | null;

  @Column("int", {
    name: "cant_activos",
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantActivos: number | null;

  @Column("int", {
    name: "cod_det_factura",
    default: () => 0,
  })
  codDetFactura: number | null;

  @Column("int", {
    name: "cod_area",
    default: () => 0,
  })
  codArea: number | null;

  @Column("int", {
    name: "cod_usuario_permiso",
    default: () => 0,
  })
  codUsuarioPermiso: number | null;

}
