import { Request, Response } from "express";
import { uid } from "uid";
import { CabeceraStyleAtsInterface } from "../../../interfaces/financiero/anexos-impuestos/ats.interface";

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
		size: 8,
		bold: true,
		color: "white",
	},
	alignment: {
		horizontal: "center",
	},
	fill: {
		type: 'pattern',
		patternType: 'solid',
		bgColor: '#315d86',
		fgColor: '#315d86',
	},
	border: styleBorder
};

const estiloTitulo3 = {
	font: {
		size: 8,
		bold: true,
		color: "white"
	},
	alignment: {
		horizontal: "center",
		bold: true
	},
	fill: {
		type: 'pattern',
		patternType: 'solid',
		bgColor: '#315d86',
		fgColor: '#315d86',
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

export const reporteComprasAtsXls = async (
	datos: any,
    res: Response,
	req: Request
) => {

    let keys = Object.keys(datos)
	
	let cabecera: CabeceraStyleAtsInterface = {
        nomLibro    	: 'ATS-COMPRAS',
        empresaCab  	: 'EMPRESA',
		nomEmpresa		: 'CHILEMP S.A',
		moduloCab		: 'MÓDULO',
		nomModulo		: 'ANEXOS E IMPUESTOS',
		opcionCab		: 'OPCIÓN',
		nomOpcion		: 'ATS-COMPRAS'
	};	
		
    let libro = new xl.Workbook();

    const titulo1 	= libro.createStyle(estiloTitulo1);
    const titulo3 	= libro.createStyle(estiloTitulo3);
    const registro 	= libro.createStyle(estiloRegistro);

    let hoja = libro.addWorksheet(cabecera.nomLibro);
	let titulo = `${cabecera.nomLibro}`;
	
    let x = 1;

	let i = 1;
	let j = 1;
	let k = 1;
	let l = 1;
	let m = 1;
	let n = 1;

    hoja.cell(1, 1, 1, 3, true).string(cabecera.empresaCab).style(titulo1);
	hoja.cell(2, 1, 2, 3, true).string(cabecera.nomEmpresa).style(registro);
    hoja.cell(3, 1, 3, 1, true).string(cabecera.moduloCab).style(titulo1);
	hoja.cell(3, 2, 3, 3, true).string(cabecera.nomModulo).style(registro);
    hoja.cell(4, 1, 4, 1, true).string(cabecera.opcionCab).style(titulo1);
	hoja.cell(4, 2, 4, 3, true).string(cabecera.nomOpcion).style(registro);

	x += 4;

	hoja.column(1).setWidth(18);
	hoja.column(2).setWidth(18);
	hoja.column(3).setWidth(18);
	hoja.column(4).setWidth(18);
	hoja.column(5).setWidth(18);
	hoja.column(6).setWidth(18);
	hoja.column(7).setWidth(18);
	hoja.column(8).setWidth(18);
	hoja.column(9).setWidth(35);
	hoja.column(10).setWidth(18);
	hoja.column(11).setWidth(18);
	hoja.column(12).setWidth(18);
	hoja.column(13).setWidth(18);
	hoja.column(14).setWidth(18);
	hoja.column(15).setWidth(18);
    hoja.column(16).setWidth(18);

    x += 1;

	if(keys.length) {
        hoja.cell(x, i).string("CÓDIGO MOVIMIENTO").style(titulo3);
        i++;
        hoja.cell(x, i).string("CI/RUC").style(titulo3);
        i++;
        hoja.cell(x, i).string("TIPO COMPROBANTE").style(titulo3);
        i++;
        hoja.cell(x, i).string("FECHA REGISTRO").style(titulo3);
        i++;
        hoja.cell(x, i).string("ESTABLECIMIENTO").style(titulo3);
        i++;
        hoja.cell(x, i).string("PUNTO EMISIÓN").style(titulo3);
        i++;
        hoja.cell(x, i).string("SECUENCIAL").style(titulo3);
        i++;
        hoja.cell(x, i).string("FECHA EMISIÓN").style(titulo3);
        i++;
        hoja.cell(x, i).string("AUTORIZACIÓN").style(titulo3);
        i++;
        hoja.cell(x, i).string("BASE NO GRABA IVA").style(titulo3);
        i++;
        hoja.cell(x, i).string("BASE IMPONIBLE").style(titulo3);
        i++;
        hoja.cell(x, i).string("MONTO IVA").style(titulo3);
        i++;
        hoja.cell(x, i).string("MONTO ICE").style(titulo3);
        i++;
        hoja.cell(x, i).string("RETENCIÓN DEL IVA 30%").style(titulo3);
        i++;
        hoja.cell(x, i).string("RETENCIÓN DEL IVA 70%").style(titulo3);
        i++;
        hoja.cell(x, i).string("RETENCIÓN DEL IVA 100%").style(titulo3);
        i++;
		hoja.cell(x, i).string("TOTAL RET. IVA").style(titulo3);
        i++;

		datos.retenciones.forEach((item: any) => {			

			hoja.cell(x, i)
				.string(String(item.descripcion)).style(titulo3);
				i++;
		})

		hoja.cell(x, i).string("TOTAL RET. FTE").style(titulo3);
        i++;

        x++;
		i=1;
		
		datos.registros.forEach((item: any) => {			

			hoja.cell(x, i)
				.string(String(item.codMov))
				.style(registro)
				i++;
	
			hoja.cell(x, i)
			  .string(String(item.ciRuc))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.tipoComprobante))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.fecRegistro))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.establecimiento))
			  .style(registro)
			  i++;
	
			hoja.cell(x, i)
			  .string(String(item.puntoEmision))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.secuencial))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.fecEmision))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.autorizacion))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.baseNoGraIva))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.baseImponible))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.montoIva))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.montoIce))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.valorRetBienes30))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.valorRetServicios70))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.valRetServ100))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.totalRetIva))
			  .style(registro)
			  i++;
			
			let retI = i;
			datos.retenciones.forEach((item: any) => {			

				hoja.cell(x, retI)
					.string(String(0)).style(registro);
					retI++;
			})

			const regRetencion = datos.retenciones.find((elem: any) => elem.codRetencion == item.codRetencion);

			let valorRet = 0;
			if(regRetencion){
				valorRet = (item.baseNoGraIva + item.baseImponible) * regRetencion.porcentajeRet;
				valorRet = Number(valorRet.toFixed(2));

				const numReg = i + Number(regRetencion.numReg) - 1;

				hoja.cell(x,numReg)
					.string(String(valorRet)).style(registro);
			}
			
			i = retI;

			hoja.cell(x, i)
			.string(String(valorRet))
			.style(registro)
			
			x++;
			i=1;

		})

		x += 1;
		hoja.cell(x, j).string("TOTALES COMPRAS").style(titulo1);
		j++;

		x += 1;

		hoja.cell(x, k).string("Nº REGISTROS").style(titulo3);
		k++;

		hoja.cell(x, k).string("BASE IMPONIBLE").style(titulo3);
		k++;

		hoja.cell(x, k).string("BASE NO GRABA IVA").style(titulo3);
		k++;

		hoja.cell(x, k).string("MONTO IVA").style(titulo3);
		k++;

		x++;
		k=1;

		hoja.cell(x, k).string(String(datos.totalRegistrosCompras)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalBaseImponibleCompras)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalBaseNoGrabaIvaCompras)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalMontoIvaCompras)).style(registro);
		k++;

		x += 1;
		hoja.cell(x, l).string("TOTALES N/C").style(titulo1);
		l++;

		x += 1;

		hoja.cell(x, m).string("Nº REGISTROS").style(titulo3);
		m++;

		hoja.cell(x, m).string("BASE IMPONIBLE").style(titulo3);
		m++;

		hoja.cell(x, m).string("BASE NO GRABA IVA").style(titulo3);
		m++;

		hoja.cell(x, m).string("MONTO IVA").style(titulo3);
		m++;

		x++;
		m=1;

		hoja.cell(x, m).string(String(datos.totalRegistrosNotasCredito)).style(registro);
		m++;

		hoja.cell(x, m).string(String(datos.totalBaseImponibleNotasCredito)).style(registro);
		m++;

		hoja.cell(x, m).string(String(datos.totalBaseNoGrabaIvaNotasCredito)).style(registro);
		m++;

		hoja.cell(x, m).string(String(datos.totalMontoIvaNotasCredito)).style(registro);
		m++;


        const doc = await libro.writeToBuffer();
		return bind(sendXlsx, null, res, doc, titulo);
    }
}

export const reporteVentasAtsXls = async (
	datos: any,
    res: Response,
	req: Request
) => {

    let keys = Object.keys(datos)
	
	let cabecera: CabeceraStyleAtsInterface = {
		nomLibro: 'ATS - VENTAS',
		nomEmpresa: 'CHILEMP S.A.',
		empresaCab: "",
		moduloCab: "",
		nomModulo: "",
		opcionCab: "",
		nomOpcion: ""
	};
		
    let libro = new xl.Workbook();

    const titulo1 	= libro.createStyle(estiloTitulo1);
    const titulo3 	= libro.createStyle(estiloTitulo3);
    const registro 	= libro.createStyle(estiloRegistro);

    let hoja = libro.addWorksheet(cabecera.nomLibro);
	let titulo = `${cabecera.nomLibro}`;
	
    let x = 1;

	let i = 1;
	let j = 1;
	let k = 1;
	let l = 1;
	let m = 1;


    hoja.cell(1, 1, 1, 10,true).string(cabecera.nomEmpresa).style(titulo1);
	hoja.cell(2, 1, 2, 10,true).string(cabecera.nomLibro).style(titulo1);

	x += 1;

	hoja.column(1).setWidth(18);
	hoja.column(2).setWidth(18);
	hoja.column(3).setWidth(18);
	hoja.column(4).setWidth(18);
	hoja.column(5).setWidth(18);
	hoja.column(6).setWidth(18);
	hoja.column(7).setWidth(18);
	hoja.column(8).setWidth(18);
	hoja.column(9).setWidth(18);

	x += 1;

	if(keys.length) {
        hoja.cell(x, i).string("TIPO ID CLIENTE").style(titulo3);
        i++;
        hoja.cell(x, i).string("ID CLIENTE").style(titulo3);
        i++;
        hoja.cell(x, i).string("TIPO COMPROBANTE").style(titulo3);
        i++;
        hoja.cell(x, i).string("NUMERO COMPROBANTES").style(titulo3);
        i++;
        hoja.cell(x, i).string("BASE NO GRABA IVA").style(titulo3);
        i++;
        hoja.cell(x, i).string("BASE IMPONIBLE").style(titulo3);
        i++;
        hoja.cell(x, i).string("BASE IMP. GAV").style(titulo3);
        i++;
        hoja.cell(x, i).string("MONTO IVA").style(titulo3);
        i++;
        hoja.cell(x, i).string("VALOR RET. IVA").style(titulo3);
        i++;
        hoja.cell(x, i).string("VALOR RET RENTA").style(titulo3);
        i++;

        x++;
		i=1;
		
		datos.registros.forEach((item: any) => {			

			hoja.cell(x, i)
				.string(String(item.tipoIdentificacion))
				.style(registro)
				i++;
	
			hoja.cell(x, i)
			  .string(String(item.cliente))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.tipoCombrobante))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.numeroComprobantes))
			  .style(registro)
			  i++;
			
			hoja.cell(x, i)
			  .string(String(item.baseNoGraIva))
			  .style(registro)
			  i++;
	
			hoja.cell(x, i)
			  .string(String(item.baseImponible))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.baseImpGrav))
			  .style(registro)
			  i++;

			hoja.cell(x, i)
			  .string(String(item.montoIva))
			  .style(registro)
			  i++;
			
			x++;
			i=1;

		})

		x += 1;
		hoja.cell(x, j).string("TOTALES VENTAS").style(titulo1);
		j++;

		x += 1;

		hoja.cell(x, k).string("Nº COMPROBANTES").style(titulo3);
		k++;

		hoja.cell(x, k).string("BASE IMPONIBLE").style(titulo3);
		k++;

		hoja.cell(x, k).string("BASE NO GRABA IVA").style(titulo3);
		k++;

		hoja.cell(x, k).string("MONTO IVA").style(titulo3);
		k++;

		x++;
		k=1;

		hoja.cell(x, k).string(String(datos.totalRegistrosVentas)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalBaseImponibleVentas)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalBaseGrabaIvaVentas)).style(registro);
		k++;
		hoja.cell(x, k).string(String(datos.totalMontoIvaVentas)).style(registro);
		k++;

		x += 1;

		hoja.cell(x, l).string("TOTALES N/C").style(titulo1);
		l++;

		x += 1;

		hoja.cell(x, l).string("Nº COMPROBANTES").style(titulo3);
		l++;

		hoja.cell(x, l).string("BASE IMPONIBLE").style(titulo3);
		l++;

		hoja.cell(x, l).string("BASE NO GRABA IVA").style(titulo3);
		l++;

		hoja.cell(x, l).string("MONTO IVA").style(titulo3);
		l++;

		x++;
		l=1;

		hoja.cell(x, l).string(String(datos.totalRegistrosNotasCredito)).style(registro);
		l++;
		hoja.cell(x, l).string(String(datos.totalBaseImponibleNotasCredito)).style(registro);
		l++;
		hoja.cell(x, l).string(String(datos.totalBaseNoGrabaIvaNotasCredito)).style(registro);
		l++;
		hoja.cell(x, l).string(String(datos.totalMontoIvaNotasCredito)).style(registro);
		l++;
		
		x += 1;

		hoja.cell(x, m).string("TOTALES N/D").style(titulo1);
		m++;

		x += 1;

		hoja.cell(x, m).string("Nº COMPROBANTES").style(titulo3);
		m++;

		hoja.cell(x, m).string("BASE IMPONIBLE").style(titulo3);
		m++;

		hoja.cell(x, m).string("BASE NO GRABA IVA").style(titulo3);
		m++;

		hoja.cell(x, m).string("MONTO IVA").style(titulo3);
		m++;

		x++;
		m=1;

		hoja.cell(x, m).string(String(datos.totalRegistrosNotasDebito)).style(registro);
		m++;
		hoja.cell(x, m).string(String(datos.totalBaseImponibleNotasDebito)).style(registro);
		m++;
		hoja.cell(x, m).string(String(datos.totalBaseNoGrabaIvaNotasDebito)).style(registro);
		m++;
		hoja.cell(x, m).string(String(datos.totalMontoIvaNotasDebito)).style(registro);
		m++;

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
