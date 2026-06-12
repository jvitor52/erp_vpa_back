import { Router } from 'express';
import { autenticacao } from '../../middlewares/autenticacao.middleware';
import { PermissaoController } from './permissao.controller';
import permissaoValidacao from './permissao.validacao';

const rotas = Router();

rotas.use(autenticacao);

const permissaoController = new PermissaoController();

rotas.post('/', permissaoValidacao.criar, permissaoController.criar);
rotas.get('/', permissaoController.listar);
rotas.delete('/:id', permissaoValidacao.excluir, permissaoController.excluir);

export default rotas;