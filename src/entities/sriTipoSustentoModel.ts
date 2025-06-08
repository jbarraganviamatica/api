import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
  } from "typeorm";
  import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

//   import { CxpMovimientos } from "./CxpMovimientos";
//   import { SriTipoComprobanteSustento } from "./SriTipoComprobanteSustento";
//   import { SegEmpresa } from "./SegEmpresa";
  
  @Index("XIF1SRI_TIPO_SUSTENTO", ["codEmpresa"], {})
  @Index("XPKSRI_TIPO_SUSTENTO", ["codTipoSustento", "codEmpresa"], {
    unique: true,
  })
  @Entity("sri_tipo_sustento")
  export class SriTipoSustentoModel {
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
      name: "cod_tipo_sustento",
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codTipoSustento: number;
  
    @Column("varchar", { name: "descripcion", nullable: true, length: 100 })
    descripcion: string | null;
  
    @Column("varchar", { name: "tipos_comprobantes", nullable: true, length: 50 })
    tiposComprobantes: string | null;
  
    // @OneToMany(
    //   () => CxpMovimientos,
    //   (cxpMovimientos) => cxpMovimientos.sriTipoSustento
    // )
    // cxpMovimientos: CxpMovimientos[];
  
    // @OneToMany(
    //   () => SriTipoComprobanteSustento,
    //   (sriTipoComprobanteSustento) => sriTipoComprobanteSustento.sriTipoSustento
    // )
    // sriTipoComprobanteSustentos: SriTipoComprobanteSustento[];
  
    // @ManyToOne(() => SegEmpresa, (segEmpresa) => segEmpresa.sriTipoSustentos, {
    //   onDelete: "NO ACTION",
    //   onUpdate: "NO ACTION",
    // })
    // @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
    // codEmpresa2: SegEmpresa;
}