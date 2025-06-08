import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { ConEstEvoPatrimonioInterface } from '../../../interfaces/financiero/contabilidad/conEstEvoPatrimonio.interface';
import ConEstEvoPatrimonioRepository from './repository';

export class ConEstEvoPatrimonioComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: ConEstEvoPatrimonioInterface
    ) {
        const {
            codEmpresa,
            codUsuario,
            fechaDesde,
            fechaHasta
        } = objFiltros;

        let condiciones = `WHERE ceep.cod_empresa = ${codEmpresa}\n`;

        condiciones += `AND ceep.cod_usuario = '${codUsuario}'\n`;
        condiciones += fechaDesde ? `AND DATE(ceep.fecha_corte) BETWEEN '${fechaDesde}' AND '${fechaHasta}'` : '';

        return new ConEstEvoPatrimonioRepository().getAll(cnx.cnxConsulta, condiciones);
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
    
}