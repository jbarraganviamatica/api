import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    BanReimpresionChequeGetAllByCodMovsBancosInterface, 
    BanReimpresionChequeGetAllDatosListInterface, 
    BanReimpresionChequeGetAllInterface 
} from '../../../interfaces/bancos/reimpresion-cheque/banReimpresionCheque.interface';
import { 
    COD_TIPO_MOV_CHEQUE, 
    COD_TIPO_PERSONA_CLIENTE, 
    COD_TIPO_PERSONA_EMPLEADO, 
    COD_TIPO_PERSONA_PROVEEDOR 
} from '../../../globals/configuracion/environment';
import { BanControlChequeEstadoEnum } from '../../../enum/banControlChequeEnum';
import BanReimpresionChequeRepository from './repository';

export default class BanReimpresionChequeComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banReimpresionChequeRepository = new BanReimpresionChequeRepository();

            await banReimpresionChequeRepository.setLcTimesNames(cnx.cnxConsulta);
            
            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );

            let datosListado = await banReimpresionChequeRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await banReimpresionChequeRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : this.buildArrayListadoReimpresionCheque(datosListado),
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    async getAllByCodMovBancos(
        cnx: CnxInterface, 
        objFiltros: BanReimpresionChequeGetAllByCodMovsBancosInterface
    ) {
        try {
            const banReimpresionChequeRepository = new BanReimpresionChequeRepository();

            const condiciones = this.buildCondicionesGetAllByCodMovBancos(objFiltros);

            await banReimpresionChequeRepository.setLcTimesNames(cnx.cnxConsulta);

            let datosListado = await banReimpresionChequeRepository.getAll(cnx.cnxConsulta, condiciones);

            return this.buildArrayListadoReimpresionCheque(datosListado);
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: BanReimpresionChequeGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codBanco,
            nroCuentaBancaria,
            nroCheque,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE mov_banco.cod_empresa = ${ codEmpresa }
            AND mov_banco.cod_tipo_mov = ${ COD_TIPO_MOV_CHEQUE }
            AND (ISNULL(mov_banco.est_cheque) OR mov_banco.est_cheque = '${ BanControlChequeEstadoEnum.Emitido }' 
                OR mov_banco.est_cheque = '${ BanControlChequeEstadoEnum.Entregado }')
            AND mov_banco.cod_banco = ${ codBanco }
            AND mov_banco.nro_cuenta_bancaria = '${ nroCuentaBancaria }'\n`;

        condiciones += (nroCheque !== 'null') ? `AND mov_banco.nro_actual = '${ nroCheque }'\n` : '';

        condiciones += `AND mov_banco.fec_movimiento BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;

        if (esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    private buildCondicionesGetAllByCodMovBancos(
        objFiltros: BanReimpresionChequeGetAllByCodMovsBancosInterface
    ) {
        const { codEmpresa, codMovBancos } = objFiltros;

        let condiciones = `WHERE mov_banco.cod_empresa = ${ codEmpresa }
            AND mov_banco.cod_tipo_mov = ${ COD_TIPO_MOV_CHEQUE }
            AND (ISNULL(mov_banco.est_cheque) OR mov_banco.est_cheque = '${ BanControlChequeEstadoEnum.Emitido }' 
                OR mov_banco.est_cheque = '${ BanControlChequeEstadoEnum.Entregado }')\n`;

        condiciones += `AND mov_banco.cod_mov_bancos IN (${ codMovBancos })\n`;
        condiciones += `ORDER BY codMovBanco ASC`;
        
        return condiciones;
    }

    private buildArrayListadoReimpresionCheque(datosListado: any[]): BanReimpresionChequeGetAllDatosListInterface[] {
        datosListado = datosListado.map(({
            tipoBeneficiario,
            nomCliente,
            nomProveedor,
            nomEmpleado,
            nomOtros,
            nomClienteReporte,
            nomProveedorReporte,
            nomEmpleadoReporte,
            ...datosMovBanco
        }) => {
            let nomBeneficiario: string = '',
                nomBeneficiarioReporte: string = '';

            switch (tipoBeneficiario) {
                case COD_TIPO_PERSONA_CLIENTE:
                    nomBeneficiario        = nomCliente;
                    nomBeneficiarioReporte = nomClienteReporte;
                    break;

                case COD_TIPO_PERSONA_PROVEEDOR:
                    nomBeneficiario        = nomProveedor;
                    nomBeneficiarioReporte = nomProveedorReporte;
                    break;

                case COD_TIPO_PERSONA_EMPLEADO:
                    nomBeneficiario        = nomEmpleado;
                    nomBeneficiarioReporte = nomEmpleadoReporte;
                    break;
            
                default:
                    nomBeneficiario = nomOtros;
                    break;
            }

            return {
                ...datosMovBanco,
                nomBeneficiario,
                nomBeneficiarioReporte
            };
        });

        return datosListado
    }
    
    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}