import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
  } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

//   import { ConTipoMovimiento } from "./ConTipoMovimiento";
//   import { ConDetPlantilla } from "./ConDetPlantilla";
  
  @Index(
    "fk_con_cab_plantilla_con_tipo_movimiento1_idx",
    ["codEmpresa", "codTipoMov"],
    {}
  )
  @Index("XIF1CON_CAB_PLANTILLA", ["codEmpresa"], {})
  @Index("XPKCON_CAB_PLANTILLA", ["codCabPlantilla", "codEmpresa"], {
    unique: true,
  })
  @Entity("con_cab_plantilla")
  export class ConCabPlantillaModel {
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
      name: "cod_tipo_mov",
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codTipoMov: number;
  
    @Column("varchar", { name: "glosa", nullable: true, length: 300 })
    glosa: string | null;
  
    @Column("varchar", {
      name: "descripcion_plantilla",
      nullable: true,
      length: 300,
    })
    descripcionPlantilla: string | null;
  
    @Column("numeric", {
      name: "cod_moneda",
      nullable: true,
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codMoneda: number | null;
  
    @Column("numeric", {
      name: "cod_sucursal",
      nullable: true,
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codSucursal: number | null;
  
    @Column("varchar", { name: "est_mayorizacion", nullable: true, length: 2 })
    estMayorizacion: string | null;
  
    @Column("numeric", {
      name: "tot_moneda_local_debito",
      nullable: true,
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    totMonedaLocalDebito: number | null;
  
    @Column("numeric", {
      name: "tot_moneda_local_credito",
      nullable: true,
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    totMonedaLocalCredito: number | null;
  
    @Column("datetime", { name: "fec_ingreso", nullable: true })
    fecIngreso: Date | null;
  
    @Column("char", { name: "cod_usuario_ing", nullable: true, length: 18 })
    codUsuarioIng: string | null;
  
    @Column("datetime", { name: "fec_actualiza", nullable: true })
    fecActualiza: Date | null;
  
    @Column("char", { name: "cod_usuario_act", nullable: true, length: 18 })
    codUsuarioAct: string | null;
  
    @Column("char", { name: "fec_mayorizacion", nullable: true, length: 18 })
    fecMayorizacion: string | null;
  
    @Column("char", { name: "usu_mayorizacion", nullable: true, length: 18 })
    usuMayorizacion: string | null;
  
    @Column("varchar", { name: "nom_plantilla", nullable: true, length: 40 })
    nomPlantilla: string | null;
  
    @Column("varchar", { name: "est_plantilla", nullable: true, length: 1 })
    estPlantilla: string | null;
  
    // @ManyToOne(
    //   () => ConTipoMovimiento,
    //   (conTipoMovimiento) => conTipoMovimiento.conCabPlantillas,
    //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
    // )
    // @JoinColumn([
    //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
    //   { name: "cod_tipo_mov", referencedColumnName: "codTipoMov" },
    // ])
    // conTipoMovimiento: ConTipoMovimiento;
  
    // @OneToMany(
    //   () => ConDetPlantilla,
    //   (conDetPlantilla) => conDetPlantilla.conCabPlantilla
    // )
    // conDetPlantillas: ConDetPlantilla[];
  }