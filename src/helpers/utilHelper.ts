export const convertCamelToSnakeCaseHelper = (palabra: string): string => {
	return palabra.split(/(?=[A-Z])/).join('_').toLowerCase();
};