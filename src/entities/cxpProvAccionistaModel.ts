import {
  Column,
  Entity,
} from "typeorm";

import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Entity("cxp_prov_accionista")
export class CxpProvAccionistaModel {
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
    name: "cod_prov_accionista",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codProvAccionista: number;

  @Column("decimal", {
    name: "cod_cuenta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuenta: number | null;

  @Column("decimal", {
    name: "porcentaje_participacion",
    nullable: true,
    precision: 10,
    scale: 6,
    transformer: new ColumnNumericTransformerHelper(),
  })
  porcentajeParticipacion: number | null;

  @Column("decimal", {
    name: "tipo_retencion_fuente",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  tipoRetencionFuente: number | null;

  @Column("decimal", {
    name: "cod_cuenta_capital_asignado",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuentaCapitalAsignado: number | null;

  @Column("decimal", { 
    name: "cod_tipo_beneficiario", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(), 
  })
  codTipoBeneficiario: number | null;

  @Column("decimal", { 
    name: "cod_tipo_dividendo", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(), 
  })
  codTipoDividendo: number | null;

}
