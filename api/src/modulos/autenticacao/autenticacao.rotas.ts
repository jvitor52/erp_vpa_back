import { Router } from "express";
import { AutenticacaoController } from "./autenticacao.controller";
import autenticacaoValidacao from "./autenticacao.validacao";

const rotas = Router();

const autenticacaoController = new AutenticacaoController();

rotas.post('/', autenticacaoValidacao.login, autenticacaoController.login);

export default rotas;