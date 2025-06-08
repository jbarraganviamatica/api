import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { ConPlanCuentaModel } from '../../../entities/conPlanCuentaModel';
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { SIGNO_NRO_CUENTA_LARGA } from '../../../globals/configuracion/environment';
import ConPlanCuentaRepository from './repository';
import _, { forEach } from "lodash";
import { ConNotasBalancesModel } from '../../../entities/conNotasBalanceModel';
import { 
    ConNotaBalanceInterface, 
    ConNotaCondicionesInterface, 
    ConPlanCuentaGetAllInterface, 
    ConPlanCuentaProcesoInterface 
} from "../../../interfaces/financiero/contabilidad/conPlanCuenta.interface";
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_EXISTE_REGISTRO, 
    NO_INGRESA_REGISTRO, 
    REGISTRO_DUPLICADO_EN_TABLA 
} from '../../../globals/seguridad/mensajes';

export default class ConPlanCuentaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }
    
    async getAllCuentas(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {

        let condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            true
        );
        
        const datosQuery = await new ConPlanCuentaRepository().getAllCuentas(cnx.cnxConsulta, condiciones);
        
        let datosListado = _.chain(datosQuery)
            .groupBy("codCuenta")
            .map((value, key) => {  
                return {
                    codCuenta: Number(key),
                    codigo: _.get(_.find(value, "codigo"), "codigo"),
                    descripcion: _.get(_.find(value, "descripcion"), "descripcion"),
                    padre: _.isNil(_.get(_.find(value, "padre"),"padre"))
                        ? null
                        : _.get(_.find(value, "padre"),"padre"),
                    tipNivel: _.get(_.find(value, "tipNivel"), "tipNivel"),
                    tipCuenta: _.get(_.find(value, "tipCuenta"), "tipCuenta"),
                    children: this.buildMapeoPlanCuenta(value, datosQuery)
                };
            })
            .value();

        datosListado = _.compact(datosListado);

        condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            false
        );

        const [ datoTotalRegistros ] = await new ConPlanCuentaRepository().getAllCountCuentas(cnx.cnxConsulta, condiciones)

        datosListado = datosListado.filter(elem => elem.padre === null);
        
        return {
            registros     : datosListado,
            totalRegistros: Number(datoTotalRegistros.cantidad)
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConPlanCuentaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {

        const {
            codEmpresa,
            campoBusqueda
        } = objFiltros;

        let condiciones = `WHERE con_plan_cuenta.cod_empresa = ${ codEmpresa } and con_plan_cuenta.est_cuenta='A'\n`;

        condiciones += campoBusqueda
            ? `AND (
                con_plan_cuenta.cod_cuenta = '${ campoBusqueda }'
                OR con_plan_cuenta.nom_cuenta LIKE '%${ campoBusqueda }%')\n`
            : '';

        return condiciones;
    }

    private buildMapeoPlanCuenta(planCuentaPadre: any, datosListado: any[]) {
        let resultado = null;

        resultado = _.chain(datosListado)
            .groupBy("codCuenta")
            .map((planCuentaHijo, codPlanCuentaHijo) => {
                if (
                    _.toNumber(_.get(_.find(planCuentaPadre, "codCuenta"), "codCuenta")) ===
                    _.get(_.find(planCuentaHijo, "padre"), "padre")
                ) {
                    
                    return {
                        codCuenta: Number(codPlanCuentaHijo),
                        codigo: _.get(_.find(planCuentaHijo, "codigo"), "codigo"),
                        descripcion: _.get(_.find(planCuentaHijo, "descripcion"), "descripcion"),
                        padre: _.get(_.find(planCuentaHijo, "padre"), "padre"),
                        tipNivel: _.get(_.find(planCuentaHijo, "tipNivel"), "tipNivel"),
                        tipCuenta: _.get(_.find(planCuentaHijo, "tipCuenta"), "tipCuenta"),
                        children: this.buildMapeoPlanCuenta(planCuentaHijo, datosListado)
                    };
                }
            })
            .compact()
            .value();

        return resultado;
    }

    getByCodCuenta(
        cnx: CnxInterface,
        codEmpresa: number,
        codCuenta: number,
    ) {
        return new ConPlanCuentaRepository().getByCodCuenta(
            cnx.cnxConsulta,
            codEmpresa,
            codCuenta
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new ConPlanCuentaRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }
    
    getAutocompleteCuentaGrupo(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string
    ) {        
        const condicionCampoBusqueda = campoBusqueda 
            ? `AND (nro_cuenta_larga LIKE '%${campoBusqueda }%' OR nom_cuenta LIKE '%${campoBusqueda }%')`
            : '';

        return new ConPlanCuentaRepository().getAutocompleteCuentaGrupo(
            cnx.cnxConsulta,
            codEmpresa,
            condicionCampoBusqueda
        );
    }

    getAutocompleteCuentaMovimiento(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string
    ) {        
        const condicionCampoBusqueda = campoBusqueda 
            ? `AND (nro_cuenta_larga LIKE '%${campoBusqueda }%' OR nom_cuenta LIKE '%${campoBusqueda }%')`
            : '';

        return new ConPlanCuentaRepository().getAutocompleteMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            condicionCampoBusqueda
        );
    }
    
    getComboCuentaMovimiento(
        cnx: CnxInterface,
        codEmpresa: number
    ) {
        return new ConPlanCuentaRepository().getComboCuentaMovimiento(
            cnx.cnxConsulta,
            codEmpresa
        );
    } 

    async getNextNroCuentaLargaByPadre(
        cnx: CnxInterface,
        codEmpresa: number, 
        codPadre: number
    ) {
        try {
            let condiciones = `WHERE cod_empresa = ${codEmpresa}\n`;

            condiciones += isNaN(codPadre) ? `AND padre IS NULL` : `AND padre = ${codPadre}`;
            
            const conPlanCuentaRepository = new ConPlanCuentaRepository();
            
            const [ { nroCuentaLarga: maxNroCuentaLarga } ] = await conPlanCuentaRepository.getMaxNroCuentaLargaByPadre(
                cnx.cnxConsulta,
                condiciones
            );

            if(!maxNroCuentaLarga){
                const [dtsCuenta] = await conPlanCuentaRepository.getByCodCuenta(
                    cnx.cnxConsulta,
                    codEmpresa,
                    codPadre
                );
                if(!dtsCuenta)
                    throw new Error (NO_EXISTE_REGISTRO('numero cuenta larga'));
                return `${dtsCuenta.nroCuentaLarga}-01`;
            }

            const datosParametro = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'mascara_plan_cta'
            );
                            
            const mascara = datosParametro.txtParametro.toUpperCase();
            
            const nextNroCuentaLarga = this.buildNroCuentaLarga(
                maxNroCuentaLarga,
                mascara,
                SIGNO_NRO_CUENTA_LARGA
            );
            
            return nextNroCuentaLarga;

        } catch ( error) {
            throw error;
        }
    }

    getByNroCuentaLarga(
        cnx: CnxInterface,
        codEmpresa: number,
        nroCuentaLarga: string
    ) {
        return new ConPlanCuentaRepository().getByNroCuentaLarga(
            cnx.cnxConsulta,
            codEmpresa,
            nroCuentaLarga
        );
    }

    getByNroCuentaLargaNota(
        cnx: CnxInterface,
        codEmpresa: number,
        nroCuentaLarga: string
    ) {
        return new ConPlanCuentaRepository().getByNroCuentaLargaNota(
            cnx.cnxConsulta,
            codEmpresa,
            nroCuentaLarga
        );
    }

    async insert(cnx: CnxInterface, payload: ConPlanCuentaProcesoInterface) {
        try {
            const conPlanCuentaRepository = new ConPlanCuentaRepository();

            const {
                codEmpresa,
                nroCuentaLarga
            } = payload;

            const [ datosCuentaExiste ] = await conPlanCuentaRepository.getByNroCuentaLarga(
                cnx.cnxConsulta,
                codEmpresa,
                nroCuentaLarga
            );

            if(datosCuentaExiste)
                throw new Error (REGISTRO_DUPLICADO_EN_TABLA('numero de cuenta larga'));
    
            const conPlanCuentaModel                = payload as ConPlanCuentaModel;
            conPlanCuentaModel.codUsuarioIng        = global.usuarioSistema.codUsuario;
            conPlanCuentaModel.estCuenta            = 'A';
            conPlanCuentaModel.fecIngreso           = new Date();
    
            const respInsertar = await conPlanCuentaRepository.insert(
                cnx.cnxProceso,
                conPlanCuentaModel
            );

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('plan de cuenta'));

            await this.insertNota(
                cnx,
                payload
            )

            return respInsertar.codCuenta;

        } catch (error) {
            throw error;
        }
    }

    async insertNota(
        cnx: CnxInterface,
        payload: ConNotaBalanceInterface
    ) {
        try {
            const conNotasBalancesModel      = payload as ConNotasBalancesModel;
            conNotasBalancesModel.codUsuario = global.usuarioSistema.codUsuario;
            conNotasBalancesModel.balance    = 'BG';
            conNotasBalancesModel.fecIngreso = new Date();

            const respInsertar = await new ConPlanCuentaRepository().insertNota(
                cnx.cnxProceso, conNotasBalancesModel
            );

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('nota'));

            return conNotasBalancesModel;

        } catch (error) {
            throw error;
        }
    }

    buildNroCuentaLarga(
        maxNroCuentaLarga: string,
        mascara: string,
        signo: string
    ) {
        const arrMascara    = mascara.split(signo);
        const maxSubCuentas = arrMascara.length;         
        
        const longitudCuentaActual: number = String(maxNroCuentaLarga).split(signo).length;
                
        if(maxSubCuentas < longitudCuentaActual)
            throw new Error("se ha excedido el limite de creación de sub cuentas");

        const longitudSegmentoMascara: number = arrMascara[longitudCuentaActual - 1].length;

        const siguienteNroCuenta: number = _.chain(maxNroCuentaLarga).split(signo).last().toNumber().value() + 1;        

        if(_.size(String(siguienteNroCuenta)) > longitudSegmentoMascara)
            throw new Error("La cantidad máxima del nivel a excedido");

        let arrCuentaActual = maxNroCuentaLarga.split(signo);            
        
        let nroCuentaNuevo = "";

        arrCuentaActual.forEach((cuenta, index: number) => {            
            if (index === longitudCuentaActual - 1) {
                nroCuentaNuevo += String(siguienteNroCuenta).padStart(longitudSegmentoMascara, "0")
            } else {
                nroCuentaNuevo += cuenta + signo;
            }
        });
        
        return nroCuentaNuevo;
    }

    async getComboNivel(
        cnx: CnxInterface,
        codEmpresa: number
    ) {
        return new ConPlanCuentaRepository().getComboNivel(cnx.cnxConsulta, codEmpresa);
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codCuenta: number,
        payload: ConPlanCuentaProcesoInterface
    ) {
        try {
            const conPlanCuentaModel            = payload as ConPlanCuentaModel;
            conPlanCuentaModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPlanCuentaModel.fecActualiza     = new Date();

            const respActualizar = await new ConPlanCuentaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCuenta,
                conPlanCuentaModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('plan de cuenta'));

            return {
                codCuenta
            };
        } catch (error) {
            throw error;
        }
    }

    async updateNota(
        cnx: CnxInterface,
        codEmpresa: number,
        codUsuario: number,
        fecDesdeBalance: string,
        fecHastaBalance: string,
        payload: ConNotaBalanceInterface
    ) {
        try {
            const { nroCuentaLarga } = payload;
            delete payload.nroCuentaLarga;

            const objCondiciones: ConNotaCondicionesInterface = {
                codEmpresa,
                codUsuario,
                nroCuentaLarga,
                fecDesdeBalance,
                fecHastaBalance
            };

            const conNotasBalancesModel            = payload as ConNotasBalancesModel;
            conNotasBalancesModel.fecActualiza     = new Date();
            conNotasBalancesModel.codUsuAct        = global.usuarioSistema.codUsuario;

            const respActualizar = await new ConPlanCuentaRepository().updateNota(
                cnx.cnxProceso,
                objCondiciones,
                conNotasBalancesModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `nota (${ nroCuentaLarga })`
                ));

            return nroCuentaLarga;
        } catch (error) {
            throw error; 
        }
    }
    
    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codCuenta: number
    ) {
        try {
            let conPlanCuentaModel              = new ConPlanCuentaModel();
            conPlanCuentaModel.estCuenta        = 'I';
            conPlanCuentaModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conPlanCuentaModel.fecActualiza     = new Date();

            const respEliminar = await new ConPlanCuentaRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codCuenta,
                conPlanCuentaModel
            );

            if(respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('plan cuenta'));

            return {
                codCuenta
            };
        } catch (error) {
            throw error;
        }
    }
}
