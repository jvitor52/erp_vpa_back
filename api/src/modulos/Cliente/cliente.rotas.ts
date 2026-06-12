import { Router } from "express";
import { autenticacao } from "../../middlewares/autenticacao.middleware";
import { ClienteController } from "./cliente.controller";
import clienteValidacao from "./cliente.validacao";

const rotas = Router();
rotas.use(autenticacao);

const clienteController = new ClienteController();

rotas.post('/', clienteValidacao.criar, clienteController.criar);
rotas.get('/', clienteController.listar);
rotas.delete('/:id', clienteValidacao.excluir, clienteController.excluir);

export default rotas;