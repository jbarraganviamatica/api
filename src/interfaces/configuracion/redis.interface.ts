export interface PayloadObtenerKeyCacheInterface {
    ipUsuario       : string;
    idUsuario       : string;
    hashUsuario     : string;
    tipo            : string;
    ipRedis         : string;
    puertoRedis     : number;
    usuarioRedis    : string; 
    contraseniaRedis: string;
}
export interface PayloadRegistrarKeyCacheInterface {
    ipUsuario          : string;
    idUsuario          : string;
    hashUsuario        : string;
    tipo               : string;
    ipRedis            : string;
    puertoRedis        : number;
    usuarioRedis       : string; 
    contraseniaRedis   : string;
    empresarioIdEmpresa?: string;
}

export interface PayloadObtenerKeyConexionInterface {
    ipUsuario       : string;
    idUsuario       : string;
    hashUsuario     : string;
    tipo            : string;
    observacionTipo : string;
    ipRedis         : string;
    puertoRedis     : number;
    usuarioRedis    : string;
    contraseniaRedis: string;
}

export interface PayloadRegistrarKeyConexionInterface {
    ipUsuario       : string;
    idUsuario       : string;
    hashUsuario     : string;
    tipo            : string;
    observacionTipo : string;
    requestConexion : object;
    ipRedis         : string;
    puertoRedis     : number;
    usuarioRedis    : string; 
    contraseniaRedis: string;
}