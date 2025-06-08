import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpAnticipoRepository from './repository';
import { 
    CxpAnticipoAutocompleteInterface,
    CxpAnticipoCabIngresarInterface, 
    CxpAnticipoGetAllDetalladoDocumentoInterface, 
    CxpAnticipoGetAllInterface, 
    CxpAnticipoGetAllReporteInterface, 
    CxpAnticipoUpdateInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpAnticipo.interface';
import { CxpAnticipoModel } from '../../../entities/cxpAnticipoModel';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { CxpAnticipoEstAnticipoEnum } from '../../../enum/cxpAnticipoEnum';

export default class CxpAnticipoComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAnticipoRepository = new CxpAnticipoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpAnticipoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpAnticipoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    async getAllReporte(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAnticipoRepository = new CxpAnticipoRepository();

            let condiciones = this.buildCondicionesGetAllReporte(
                objFiltros,
                objPaginacion,
                true
            );

            const datosListado = await cxpAnticipoRepository.getAllReporte(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllReporte(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpAnticipoRepository.getAllCountReporte(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    getByCodAnticipo(
        cnx: CnxInterface,
        codEmpresa: number,        
        codAnticipo: number
    ) {
        return new CxpAnticipoRepository().getByCodAnticipo(
            cnx.cnxConsulta,
            codEmpresa,
            codAnticipo
        );
    }

    getAutocompleteAnticipo(
        cnx: CnxInterface,
        condiciones: CxpAnticipoAutocompleteInterface
    ) {
        return new CxpAnticipoRepository().getAutocompleteAnticipo(
            cnx.cnxConsulta,
            condiciones
        );
       
    }

    private buildCondicionesGetAll(
        objFiltros: CxpAnticipoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codFormaPago,
            estado,
            codProveedor,
            fecDesde,
            fecHasta,
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE anticipo.cod_empresa = ${ codEmpresa }\n`;
        condiciones += codProveedor != 'null' ? `AND anticipo.cod_proveedor = ${ codProveedor }\n` : '';
        condiciones += codFormaPago != 'null' ? `AND fpago.cod_forma_pago = ${ codFormaPago }\n` : '';
        condiciones += estado ? `AND anticipo.est_anticipo = '${ estado }'\n` : '';
        condiciones += (fecDesde && fecHasta) ? `AND DATE(anticipo.fec_anticipo) BETWEEN '${fecDesde}' AND '${ fecHasta }'\n` : '';
        condiciones += campoBusqueda
        ? `AND (anticipo.descripcion_ant = '${campoBusqueda}' 
            OR seg_banco.cod_anticipo LIKE '%${ campoBusqueda }%')\n` 
        : '';
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    private buildCondicionesGetAllReporte(
        objFiltros: CxpAnticipoGetAllReporteInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codFormaPago,
            estado,
            codProveedor,
            fecDesde,
            fecHasta,
            saldoCero
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `left join cxp_abono_cuota on cxp_abono_cuota.cod_empresa = cxp_mov_pagos.cod_empresa and  cxp_abono_cuota.sec_mov_pago = cxp_mov_pagos.sec_mov_pago and cxp_abono_cuota.fec_pago <= '${fecHasta}' \n`
        condiciones += `WHERE cxp_anticipo.cod_empresa = ${ codEmpresa }\n`;
        condiciones += codProveedor != 'null' ? `AND cxp_anticipo.cod_proveedor = ${ codProveedor }\n` : '';
        condiciones += codFormaPago != 'null' ? `AND cxp_forma_pago.cod_forma_pago = ${ codFormaPago }\n` : '';
        condiciones += estado ? `AND cxp_anticipo.est_anticipo = '${ estado }'\n` : '';
        condiciones += (fecDesde && fecHasta) ? `AND DATE(cxp_anticipo.fec_anticipo) BETWEEN '${fecDesde}' AND '${ fecHasta }'\n` : '';
        
        condiciones += `GROUP by cxp_anticipo.cod_empresa, cxp_anticipo.cod_anticipo \n`
        condiciones += saldoCero == 0 ? `having cxp_anticipo.valor_anticipo - IFNULL(sum(if(ifnull(cxp_abono_cuota.est_tipo_pago,'AN') = 'AN',0,cxp_mov_pagos.valor_uso_anticipo)),0) > 0 ORDER BY cxp_anticipo.fec_anticipo \n`: '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }
        return condiciones;
    }

    async insert(cnx: CnxInterface, payload: CxpAnticipoCabIngresarInterface) {
        try {

            const cxpAnticipoModel            = payload as CxpAnticipoModel;

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_anticipo"
            );

            cxpAnticipoModel.codAnticipo      = valParametro;
            cxpAnticipoModel.codUsuarioIng    = global.usuarioSistema.codUsuario;
            cxpAnticipoModel.fecIngreso       = new Date();

            const respIngresar = await new CxpAnticipoRepository().insert(cnx.cnxProceso, cxpAnticipoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('anticipo'));
            
            return {
                codAnticipo: cxpAnticipoModel.codAnticipo
            }

        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codAnticipo: number, 
        payload: CxpAnticipoUpdateInterface
    ) {
        try {
            const cxpAnticipoModel         = payload as CxpAnticipoModel;
            cxpAnticipoModel.fecActualiza = new Date();
            cxpAnticipoModel.codUsuarioAct = global.usuarioSistema.codUsuario;

            const respActualizar = await new CxpAnticipoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codAnticipo,
                cxpAnticipoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `anticipo (cod anticipo: ${ codAnticipo })`
                ));
                
            return codAnticipo;
            
        } catch (error) {
            throw error;
        }
    }
    
    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codAnticipo: number
    ) {
        try {
            const cxpAnticipoModel         = new CxpAnticipoModel();
            cxpAnticipoModel.estAnticipo    = CxpAnticipoEstAnticipoEnum.Anulado;
            cxpAnticipoModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpAnticipoModel.fecActualiza  = new Date();

            const respActualizar = await new CxpAnticipoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codAnticipo,
                cxpAnticipoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('anticipo'));
                
            return codAnticipo;
            
        } catch (error) {
            throw error;
        }
    }

}