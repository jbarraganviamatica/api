import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

// import { ConCabPlantilla } from "./ConCabPlantilla";
// import { ConPlanCuenta } from "./ConPlanCuenta";

@Index(
  "fk_con_det_plantilla_con_cab_plantilla1_idx",
  ["codCabPlantilla", "codEmpresa"],
  {}
)
@Index(
  "fk_con_det_plantilla_con_plan_cuenta1_idx",
  ["codCuenta", "codEmpresa"],
  {}
)
@Entity("con_det_plantilla")
export class ConDetPlantillaModel {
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
    name: "cod_cab_plantilla",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabPlantilla: number;

  @Column("numeric", {
    primary: true,
    name: "sec_det_plantilla",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetPlantilla: number;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    name: "val_moneda_local_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaLocalDebito: number | null;

  @Column("numeric", {
    name: "val_moneda_local_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valMonedaLocalCredito: number | null;

  @Column("varchar", { name: "txt_detalle", nullable: true, length: 300 })
  txtDetalle: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_centro_costo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCentroCosto: number | null;;

//   @ManyToOne(
//     () => ConCabPlantilla,
//     (conCabPlantilla) => conCabPlantilla.conDetPlantillas,
//     { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
//   )
//   @JoinColumn([
//     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
//     { name: "cod_cab_plantilla", referencedColumnName: "codCabPlantilla" },
//   ])
//   conCabPlantilla: ConCabPlantilla;

//   @ManyToOne(
//     () => ConPlanCuenta,
//     (conPlanCuenta) => conPlanCuenta.conDetPlantillas,
//     { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
//   )
//   @JoinColumn([
//     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
//     { name: "cod_cuenta", referencedColumnName: "codCuenta" },
//   ])
//   conPlanCuenta: ConPlanCuenta;
}