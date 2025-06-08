import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConTipoMovGetAllInterface, ConTipoMovProcesoInterface } from '../../../interfaces/financiero/contabilidad/conTipoMovimiento.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { ConTipoMovimientoModel } from '../../../entities/conTipoMovimientoModel';
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { 
    NO_INGRESA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import ConTipoMovimientoRepository from "./repository";
import { COD_MODULO_BANCOS } from "../../../globals/configuracion/environment";

export default class ConTipoMovimientoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conTipoMovimientoRepository = new ConTipoMovimientoRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await conTipoMovimientoRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await conTipoMovimientoRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConTipoMovGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            estTipoMovimiento,
            tipMovimiento
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_tipo_movimiento.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += campoBusqueda
            ? `AND (con_tipo_movimiento.cod_tipo_mov = '${ campoBusqueda }' 
                OR con_tipo_movimiento.nom_tipo_mov LIKE '%${ campoBusqueda }%' 
                OR con_tipo_movimiento.anio = '${ campoBusqueda }')\n` 
            : '';
        condiciones += estTipoMovimiento ? `AND con_tipo_movimiento.est_tipo_movimiento = '${ estTipoMovimiento }'\n` : '';
        condiciones += tipMovimiento ? `AND con_tipo_movimiento.tip_movimiento = '${ tipMovimiento }'\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getByCodTipoMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,        
        codTipoMov: number
    ) {
        return new ConTipoMovimientoRepository().getByCodTipoMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoMov
        );
    }

    getByNombre(
        cnx: CnxInterface,
        codEmpresa: number,        
        nombre: string
    ) {
        return new ConTipoMovimientoRepository().getByNombre(
            cnx.cnxConsulta,
            codEmpresa,
            nombre
        );
    }

    getByAbreviatura(
        cnx: CnxInterface,
        codEmpresa: number,        
        abreviatura: string
    ) {
        return new ConTipoMovimientoRepository().getByAbreviatura(
          cnx.cnxConsulta,
          codEmpresa,
          abreviatura
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new ConTipoMovimientoRepository().getCombo(cnx.cnxConsulta, codEmpresa);
    }
    
    getComboModBancosByTipoMov(cnx: CnxInterface, codEmpresa: number, tipMovimiento: string) {
        let condiciones = `WHERE cod_empresa = ${ codEmpresa }\n`;
        condiciones += `AND cod_modulo = ${COD_MODULO_BANCOS}\n`;
        condiciones += (tipMovimiento != '') ? `AND tip_movimiento = '${ tipMovimiento }'\n` : '';
        condiciones += `AND est_tipo_movimiento = 'A'\n`;
        condiciones += `ORDER BY codigo`;

        return new ConTipoMovimientoRepository().getComboModBancosByTipoMov(cnx.cnxConsulta, condiciones);
    }

    async insert(cnx: CnxInterface, payload: ConTipoMovProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload .codEmpresa,
                'cod_tipo_mov'
            );

            const conTipoMovimientoModel               = payload as ConTipoMovimientoModel;
            conTipoMovimientoModel.codTipoMov          = valParametro;
            conTipoMovimientoModel.secuenciaMovimiento = 1;
            conTipoMovimientoModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            conTipoMovimientoModel.fecIngreso          = new Date();

            const respInsertar = await new ConTipoMovimientoRepository().insert(cnx.cnxProceso, conTipoMovimientoModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('tipo movimiento'));

            return conTipoMovimientoModel.codTipoMov;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoMov: number,
        payload: ConTipoMovProcesoInterface
    ) {
        try {
            const conTipoMovimientoModel         = payload as ConTipoMovimientoModel;
            conTipoMovimientoModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            conTipoMovimientoModel.fecActualiza  = new Date();

            const respActualizar = await new ConTipoMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoMov,
                conTipoMovimientoModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('tipo movimiento'));
            
            return codTipoMov;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoMov: number
    ) {
        try {
            let conTipoMovimientoModel               = new ConTipoMovimientoModel();
            conTipoMovimientoModel.estTipoMovimiento = 'I';
            conTipoMovimientoModel.codUsuarioAct     = global.usuarioSistema.codUsuario;
            conTipoMovimientoModel.fecActualiza      = new Date();

            const respELiminar = await new ConTipoMovimientoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codTipoMov,
                conTipoMovimientoModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('tipo movimiento'));

            return codTipoMov;
        } catch (error) {
            throw error;
        }
    }
    
}