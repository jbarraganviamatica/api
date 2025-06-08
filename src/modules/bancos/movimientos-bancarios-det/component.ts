import { CajBankDetMovimientosBancosModel } from '../../../entities/cajBankDetMovimientosBancosModel';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    BanMovBancariaGetAllInterface, 
    BanMovBancariaProcesoDetInterface, 
    BanMovBancarioDetProcesoInterface 
} from '../../../interfaces/financiero/bancos/banMovBancariosDet.interface';
import BanMovBancarioDetRepository from './repository';

export default class BanMovBancarioDetComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banMovBancarioDetRepository = new BanMovBancarioDetRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );

            const datosListado = await banMovBancarioDetRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await banMovBancarioDetRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros       : datosListado,
                totalRegistros  : Number(datosTotalRegistros.cantidad)
            };

        } catch (error) {
            throw error;
        }
    }
    
    private buildCondicionesGetAll(
        objFiltros: BanMovBancariaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const { codEmpresa, codMovBancos } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE caj_bank_det_movimientos_bancos.cod_empresa = ${ codEmpresa }\n`;
        condiciones += `AND caj_bank_det_movimientos_bancos.cod_mov_bancos = '${ codMovBancos }'\n`;

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }
    
    getMaxCodByCodMovBancos(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovBancos: string
    ) {
        return new BanMovBancarioDetRepository().getMaxCodByCodMovBancos(
            cnx.cnxConsulta,
            codEmpresa,
            codMovBancos
        );
    }

    async getByCodMovDet(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovBancos: number
      ) {
        const [payload] = await new BanMovBancarioDetRepository().getByCodMovDet(
          cnx.cnxConsulta,
          codEmpresa,
          codMovBancos
        );
        return payload;
    }

    async insert(cnx: CnxInterface, payload: BanMovBancariaProcesoDetInterface) {
        try {
            const cajBankDetMovimientosBancosModel = payload as unknown as CajBankDetMovimientosBancosModel;

            const respIngresar = await new BanMovBancarioDetRepository().insert(cnx.cnxProceso, cajBankDetMovimientosBancosModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `detalle mov. bancos (${cajBankDetMovimientosBancosModel.secDetalleBancos})`
                ));

            return cajBankDetMovimientosBancosModel.codMovBancos;
        } catch (error) {
            throw error;
        }
    }

    async insertTransaccion(cnx: CnxInterface, payload: BanMovBancarioDetProcesoInterface) {
        try {
            const cajBankDetMovimientosBancosModel = payload as CajBankDetMovimientosBancosModel;

            const respIngresar = await new BanMovBancarioDetRepository().insert(cnx.cnxProceso, cajBankDetMovimientosBancosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `det mov bancario (sec detalle bancos: ${ cajBankDetMovimientosBancosModel.secDetalleBancos })`
                ));
                
            return cajBankDetMovimientosBancosModel.secDetalleBancos;
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
    
}