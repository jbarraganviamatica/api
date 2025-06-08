import { Request, Response } from "express";
import { uid } from "uid";
import { 
	CabeceraInterface, 
	ConEstFinComparativosRequest,
} from '../../../interfaces/financiero/contabilidad/conEstFinComparativos.interface';

const xl = require("excel4node");
const { bind } = require("lodash");

const styleBorder = {
	bottom: {
		style: "thin",
        color: "#888a8a"
	},
	left: {
		style: "thin",
        color: "#888a8a"
	},
	right: {
		style: "thin",
        color: "#888a8a"
	},
	top: {
		style: "thin",
        color: "#888a8a"
	}
};

const estiloTitulo1 = {
	font: {
		size: 10,
		bold: true,
		color: "black",
	},
	alignment: {
		horizontal: "center",
	},
	fill: {
		type: 'pattern',
		patternType: 'solid',
		bgColor: '#f5f7f7',
		fgColor: '#f5f7f7',
	},
	border: styleBorder
};

const estiloTitulo3 = {
	font: {
		size: 8,
	},
	alignment: {
		horizontal: "center",
	},
	fill: {
		type: 'pattern',
		patternType: 'solid',
		bgColor: '#c9c9c9',
		fgColor: '#c9c9c9',
	},
	border: styleBorder,
};

const estiloRegistro = {
	font: {
		size: 8,
	},
	alignment: {
		horizontal: "center",
	},
	border: styleBorder,
};

export const reportEstadosComparativosXls = async (
	payload: ConEstFinComparativosRequest,
    res: Response,
	req: Request
) => {

    let keys = Object.keys(payload)
	
	let cabecera: CabeceraInterface = {
        nomLibro    : 'ESTADOS FINANCIEROS',
        nomEmpresa  : 'CHILEMP S.A.',
        tipoEstado  : 'ESTADO DE SITUACION FINANCIERO',
        rango       : 'RANGO DE MESES ENERO - DICIEMBRE',
        anio        : '2022'
	};
		
    let libro = new xl.Workbook();

    const titulo1 	= libro.createStyle(estiloTitulo1);
    const titulo3 	= libro.createStyle(estiloTitulo3);
    const registro 	= libro.createStyle(estiloRegistro);

    let hoja = libro.addWorksheet(cabecera.nomLibro);
	let titulo = `${cabecera.nomLibro}`;

    let x = 1;
	let i = 1;

    hoja.cell(1, 1, 1, 26,true).string(cabecera.nomEmpresa).style(titulo1);
    hoja.cell(2, 1, 2, 26,true).string(cabecera.tipoEstado).style(titulo1);
    hoja.cell(3, 1, 3, 26,true).string(cabecera.rango).style(titulo1);

    hoja.cell(5, 3, 5, 26,true).string(cabecera.anio).style(titulo1);
	x += 1;

    hoja.column(1).setWidth(20);
	hoja.column(2).setWidth(30);
	hoja.column(3).setWidth(10);
	hoja.column(4).setWidth(10);
	hoja.column(5).setWidth(10);
	hoja.column(6).setWidth(10);
	hoja.column(7).setWidth(10);
	hoja.column(8).setWidth(10);
	hoja.column(9).setWidth(10);
	hoja.column(10).setWidth(10);
	hoja.column(11).setWidth(10);
	hoja.column(12).setWidth(10);
	hoja.column(13).setWidth(10);
	hoja.column(14).setWidth(10);
	hoja.column(15).setWidth(10);
    hoja.column(16).setWidth(10);
	hoja.column(17).setWidth(10);
	hoja.column(18).setWidth(10);
	hoja.column(19).setWidth(10);
	hoja.column(20).setWidth(10);
	hoja.column(21).setWidth(10);
    hoja.column(22).setWidth(10);
	hoja.column(23).setWidth(10);
	hoja.column(24).setWidth(10);
	hoja.column(25).setWidth(10);
    hoja.column(25).setWidth(10);

    x += 4;
    i +=2;

    if(keys.length) {
        hoja.cell(x, i).string("enero").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("febrero").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("marzo").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("abril").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("mayo").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("junio").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("julio").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("agosto").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("septiembre").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("octubre").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("noviembre").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;
        hoja.cell(x, i).string("diciembre").style(titulo3);
        i++;
        hoja.cell(x, i).string("variación (+/-)").style(titulo3);
        i++;

        x++;
		i=1;
		
		Object.values(payload).forEach(item => {			

			hoja.cell(x, i)
				.string(String(item.nro_cuenta_larga))
				.style(registro)
				.style({ alignment: { horizontal: "left" } })
				.style({ font: { bold: true }})
				i++;
	
			hoja.cell(x, i)
			  .string(String(item.nom_cuenta))
			  .style(registro)
			  .style({ alignment: { horizontal: "left" } })
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_ene))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_ene))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.saldo_feb))
			  .style(registro)
			  i++;
	
			hoja.cell(x, i)
			  .string(String(item.saldo2_feb))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_mar))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_mar))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_abr))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_abr))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_may))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.saldo2_may))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_jun))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_jun))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_jul))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_jul))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.saldo_ago))
			  .style(registro)
			  i++;
	
			hoja.cell(x, i)
			  .string(String(item.saldo2_ago))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_sep))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_sep))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_oct))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_oct))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_nov))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.saldo2_nov))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo_dic))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.saldo2_dic))
			  .style(registro)
			  i++;
			
			  x++;
			  i=1;
		})



        const doc = await libro.writeToBuffer();
		return bind(sendXlsx, null, res, doc, titulo);
    }
}

const sendXlsx = (res: any, doc: any, name: any) => {
	res.status(200);
	res.type("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
	res.set({
	  "Cache-Control": "no-cache",
	  "Content-Length": doc.byteLength,
	  "Content-Disposition": "attachment; filename=" + `${name || uid()}.xlsx`,
	});
	res.end(Buffer.from(doc, "base64"));
};
