import { Router } from "express";
import { autenticacao } from "../../middlewares/autenticacao.middleware";
import { EmpresaController } from "./empresa.controller";
import empresaValidacao from "./empresa.validacao";

const rotas = Router();

rotas.use(autenticacao);

const empresaController = new EmpresaController();

rotas.post('/', empresaValidacao.criarEmpresa, empresaController.criar);
rotas.get('/', empresaController.listar);
rotas.delete('/:id', empresaValidacao.excluirEmpresa, empresaController.excluir);

export default rotas;