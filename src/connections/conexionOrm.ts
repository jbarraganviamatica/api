import {
	ConnectionOptions,
	createConnections,
	getConnection,
    getConnectionManager
} from "typeorm";
import { BD_NOMBRE } from "../globals/configuracion/environment";

export const conexionOrm = async (
	cnxIp: string,
	cnxPuerto: number,
	cnxNombreBD: string,
	cnxUsuario: string,
	cnxContrasenia: string,
	dialect: string
) => {
	try {
		let nombreBD = BD_NOMBRE === cnxNombreBD ? "default" : cnxNombreBD;

		if (!getConnectionManager().has(nombreBD)) {

			const urlLinux = __dirname.replace("/connections", "") + "/entities/*.js";
			
			const cnn: ConnectionOptions = {
				name    : nombreBD,
				database: cnxNombreBD || nombreBD,
				type    : dialect as any,
				username: cnxUsuario,
				password: cnxContrasenia,
				port    : cnxPuerto,
				host    : cnxIp,
				entities: [urlLinux],
				logging : true,
				extra   : {
					decimalNumbers: true
				}
			};

			const cnnConsulta: ConnectionOptions = {
				name    : `${nombreBD}_con`,
				database: cnxNombreBD || nombreBD,
				type    : dialect as any,
				username: `${cnxUsuario}_con`,
				password: cnxContrasenia,
				port    : cnxPuerto,
				host    : cnxIp,
				entities: [urlLinux],
				logging : true,
				extra   : {
					decimalNumbers: true
				}
			};

			await createConnections([cnn, cnnConsulta ]);

			const conex = {
				cnxProceso : getConnection(nombreBD).createEntityManager(),
				cnxConsulta: getConnection( `${nombreBD}_con`).createEntityManager()
			}

			await conex.cnxConsulta.query('SET SESSION transaction_read_only = 1;');
			
			return conex;
		} else {

			const cnxConsulta = getConnection( `${nombreBD}_con`).createEntityManager();
			cnxConsulta.query('SET SESSION transaction_read_only = 1;')

			return {
				cnxProceso: getConnection(nombreBD).createEntityManager(),
				cnxConsulta
			};
		} 
	}
	catch(error) {
		throw error;
	}
};