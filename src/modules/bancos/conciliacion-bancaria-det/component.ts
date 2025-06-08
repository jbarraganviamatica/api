import { CajBankDetConciliacionModel } from '../../../entities/cajBankDetConciliacionModel';
import { NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import BanConciliacionDetRepository from './repository';
import { 
    BanConciliacionDetClavesInterface, 
    BanConciliacionDetGetAllInterface, 
    BanConciliacionDetMovimientosInterface, 
    BanConciliacionDetQueryInterface
} from '../../../interfaces/financiero/bancos/banConciliacionBancariaDet';
import { ConTipoMovimientoEnum } from '../../../enum/conTipoMovimientoEnum';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';

export default class BanConciliacionDetComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }
    
    async getAllDetMovimientos(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ){
        try {
            const banConciliacionDetRepository = new BanConciliacionDetRepository();

            let condiciones = this.buildCondicionesGetAllDetMovimientos(objFiltros, objPaginacion, true);

            const datosListado = await banConciliacionDetRepository.getAllDetMovimientos(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllDetMovimientos(objFiltros, objPaginacion, false);

            const [datosTotalRegistros] = await banConciliacionDetRepository.getAllCount(cnx.cnxConsulta, condiciones);
            
            return {
                registros       : datosListado,
                totalRegistros  : Number(datosTotalRegistros.cantidad) 
            };
        } catch (error) {
            throw error;
        }
    }

    buildCondicionesGetAllDetMovimientos(
        objFiltros: BanConciliacionDetMovimientosInterface, 
        objPaginacion: PaginacionInterface, 
        esListado: boolean
    ){
        let objQuery: BanConciliacionDetQueryInterface = {
            camposSelect   : '',
            relacionesTabla: '',
            condiciones    : ''
        };

        const {
            codEmpresa,
            codMaestroBancos,
            fecCorte,
            codMovBancos,
            codTipoMov,
            descripcion
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        objQuery.camposSelect += `(CASE
            WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.Cheque}
                THEN caj_bank_movimientos_bancos.nro_actual
            WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.NotasCreditoBco} 
                OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.NotasDebitoBco} 
            THEN caj_bank_movimientos_bancos.num_nota
            WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosBco} 
                OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosCheque} 
                OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosEfectivo}
            THEN caj_bank_movimientos_bancos.num_papeleta_deposito
        END) AS nroDocumento`;

        objQuery.relacionesTabla = `LEFT JOIN con_tipo_movimiento ON caj_bank_movimientos_bancos.cod_empresa = con_tipo_movimiento.cod_empresa
        AND caj_bank_movimientos_bancos.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov\n`;
        objQuery.relacionesTabla += `LEFT JOIN caj_bank_det_movimientos_bancos ON caj_bank_movimientos_bancos.cod_empresa = caj_bank_det_movimientos_bancos.cod_empresa
        AND caj_bank_movimientos_bancos.cod_mov_bancos = caj_bank_det_movimientos_bancos.cod_mov_bancos\n`;
        objQuery.relacionesTabla += `LEFT JOIN caj_bank_det_conciliacion ON caj_bank_movimientos_bancos.cod_empresa = caj_bank_det_conciliacion.cod_empresa
        AND caj_bank_movimientos_bancos.cod_mov_bancos = caj_bank_det_conciliacion.cod_mov_bancos\n`;
        objQuery.relacionesTabla += `LEFT JOIN caj_bank_cab_conciliacion ON caj_bank_det_conciliacion.cod_empresa = caj_bank_cab_conciliacion.cod_empresa
        AND caj_bank_det_conciliacion.cod_cab_conciliacion = caj_bank_cab_conciliacion.cod_cab_conciliacion\n`;
        objQuery.relacionesTabla += `LEFT JOIN vts_persona_cliente ON caj_bank_movimientos_bancos.cod_empresa = vts_persona_cliente.cod_empresa
        AND caj_bank_movimientos_bancos.cod_beneficiario = vts_persona_cliente.cod_cliente\n`
        objQuery.relacionesTabla += `LEFT JOIN persona ON vts_persona_cliente.cod_persona = persona.cod_persona\n`

        objQuery.condiciones = `WHERE caj_bank_movimientos_bancos.cod_empresa = ${ codEmpresa }\n`;
        objQuery.condiciones += codMaestroBancos ? `AND caj_bank_movimientos_bancos.cod_maestro_bancos = ${codMaestroBancos}\n`: '';
        objQuery.condiciones += fecCorte ? `AND DATE(caj_bank_movimientos_bancos.fec_movimiento) <= '${fecCorte}'\n` : '';
        objQuery.condiciones += codMovBancos ? `AND caj_bank_movimientos_bancos.cod_mov_bancos = '${codMovBancos}'\n` : '';
        objQuery.condiciones += (codTipoMov != 'null') ? `AND caj_bank_movimientos_bancos.cod_tipo_mov = ${codTipoMov}\n` : '';
        objQuery.condiciones += descripcion ? `AND caj_bank_movimientos_bancos.descripcion_movimiento LIKE '%${ descripcion }%'\n` : '';
        objQuery.condiciones += `AND(caj_bank_movimientos_bancos.est_conciliacion IS NULL OR caj_bank_movimientos_bancos.est_conciliacion != 'S')\n`;
        
        if (esListado) {
            objQuery.condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return objQuery;
    }

    async getAllDetRegistrosSeleccionados(
        cnx: CnxInterface,
        objFiltros: any
    ){
        try {
            let objQuery: BanConciliacionDetQueryInterface = {
                camposSelect   : '',
                relacionesTabla: '',
                condiciones    : ''
            };

            const {
                codEmpresa,
                codMaestroBancos,
                fecCorte,
                codMovBancos,
                codTipoMov,
                descripcion,
                codCabConciliacion
            } = objFiltros;

            objQuery.camposSelect += `(CASE
                WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.Cheque}
                    THEN caj_bank_movimientos_bancos.nro_actual
                WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.NotasCreditoBco} 
                    OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.NotasDebitoBco} 
                THEN caj_bank_movimientos_bancos.num_nota
                WHEN caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosBco} 
                    OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosCheque} 
                    OR caj_bank_movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.DepositosEfectivo}
                THEN caj_bank_movimientos_bancos.num_papeleta_deposito
            END) AS nroDocumento`;

            objQuery.relacionesTabla = `LEFT JOIN con_tipo_movimiento ON caj_bank_movimientos_bancos.cod_empresa = con_tipo_movimiento.cod_empresa
            AND caj_bank_movimientos_bancos.cod_tipo_mov = con_tipo_movimiento.cod_tipo_mov\n`;
            objQuery.relacionesTabla += `LEFT JOIN caj_bank_det_movimientos_bancos ON caj_bank_movimientos_bancos.cod_empresa = caj_bank_det_movimientos_bancos.cod_empresa
            AND caj_bank_movimientos_bancos.cod_mov_bancos = caj_bank_det_movimientos_bancos.cod_mov_bancos\n`;
            objQuery.relacionesTabla += `LEFT JOIN caj_bank_det_conciliacion ON caj_bank_movimientos_bancos.cod_empresa = caj_bank_det_conciliacion.cod_empresa
            AND caj_bank_movimientos_bancos.cod_mov_bancos = caj_bank_det_conciliacion.cod_mov_bancos\n`;
            objQuery.relacionesTabla += `LEFT JOIN caj_bank_cab_conciliacion ON caj_bank_det_conciliacion.cod_empresa = caj_bank_cab_conciliacion.cod_empresa
            AND caj_bank_det_conciliacion.cod_cab_conciliacion = caj_bank_cab_conciliacion.cod_cab_conciliacion\n`;
            objQuery.relacionesTabla += `LEFT JOIN vts_persona_cliente ON caj_bank_movimientos_bancos.cod_empresa = vts_persona_cliente.cod_empresa
            AND caj_bank_movimientos_bancos.cod_beneficiario = vts_persona_cliente.cod_cliente\n`
            objQuery.relacionesTabla += `LEFT JOIN persona ON vts_persona_cliente.cod_persona = persona.cod_persona\n`
            
            objQuery.condiciones = `WHERE caj_bank_movimientos_bancos.cod_empresa = ${ codEmpresa }\n`;
            objQuery.condiciones += codMaestroBancos ? `AND caj_bank_cab_conciliacion.cod_maestro_bancos = ${codMaestroBancos}\n`: '';
            objQuery.condiciones += fecCorte ? `AND DATE(caj_bank_cab_conciliacion.fec_corte) <= '${fecCorte}'\n` : '';
            objQuery.condiciones += codMovBancos ? `AND caj_bank_movimientos_bancos.cod_mov_bancos = '${codMovBancos}'\n` : '';
            objQuery.condiciones += (codTipoMov != 'null') ? `AND caj_bank_movimientos_bancos.cod_tipo_mov = ${codTipoMov}\n` : '';
            objQuery.condiciones += descripcion ? `AND caj_bank_movimientos_bancos.descripcion_movimiento LIKE '%${ descripcion }%'\n` : '';
            objQuery.condiciones += `AND caj_bank_det_conciliacion.cod_cab_conciliacion = ${codCabConciliacion}`;

            return new BanConciliacionDetRepository().getAllDetRegistrosSeleccionados(cnx.cnxConsulta, objQuery);

        } catch (error) {
            throw error;
        }
    }

    getMaxCodCabConciliacion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabConciliacion: number
    ) {
        return new BanConciliacionDetRepository().getMaxCodCabConciliacion(
            cnx.cnxConsulta,
            codEmpresa,
            codCabConciliacion
        );
    }

    async insert(cnx: CnxInterface, payload: BanConciliacionDetGetAllInterface) {
        try {
            const cajBankDetConciliacionModel = payload as unknown as CajBankDetConciliacionModel;

            const respIngresar = await new BanConciliacionDetRepository().insert(cnx.cnxProceso, cajBankDetConciliacionModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `detalle conciliacion (${cajBankDetConciliacionModel.codDetConciliacion})`
                ));
            return cajBankDetConciliacionModel.codCabConciliacion;
        } catch (error) {
            throw error;
        }
    }

    async hardDelete(cnx: CnxInterface, objCondiciones: BanConciliacionDetClavesInterface) {
        try {
            const respEliminar = await new BanConciliacionDetRepository().hardDelete(
                cnx.cnxProceso,
                objCondiciones
            );

            if(respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO(
                    `conciliacion det (${objCondiciones.codDetConciliacion})`
                ));
            return objCondiciones.codCabConciliacion;
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error('Method not implemented.');
    }
    
}