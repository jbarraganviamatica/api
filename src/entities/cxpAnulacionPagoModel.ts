import {
  Column,
  Entity,
} from "typeorm";

import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Entity("cxp_anulacion_pago")
export class CxpAnulacionPagoModel {
  @Column("decimal", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("decimal", {
    primary: true,
    name: "cod_anulacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codAnulacion: number;

  @Column("decimal", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMovimiento: number;

  @Column("decimal", {
    primary: true,
    name: "sec_cuota",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secCuota: number;

  @Column("decimal", {
    name: "valor_anulacion",
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorAnulacion: number;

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

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransacion: string | null;


  @Column("decimal", {
    name: "sec_abono",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secAbono: number;

}
