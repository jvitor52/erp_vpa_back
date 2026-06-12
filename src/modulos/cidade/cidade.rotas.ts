import { Router } from "express";
import { autenticacao } from "../../middlewares/autenticacao.middleware";
import { CidadeController } from "./cidade.controller";
import cidadeValidacao from "./cidade.validacao";


const rotas = Router();

const cidadeController = new CidadeController();

rotas.use(autenticacao);
rotas.post('/', cidadeValidacao.criarCidade, cidadeController.criar);
rotas.get('/', cidadeController.listar);

export default rotas;