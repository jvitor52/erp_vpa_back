import "express-serve-static-core";

declare module "express-serve-static-core" {
  interface Request {
    usuario: {
      id: string;
      empresaId: string;
      nome: string;
      email: string;
    };
  }
}