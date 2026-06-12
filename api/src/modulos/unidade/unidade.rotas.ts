import { Router } from 'express';
import { autenticacao } from '../../middlewares/autenticacao.middleware';
import { UnidadeController } from './unidade.controller';
import unidadeValidator from './unidade.validacao';

const rotas = Router();

rotas.use(autenticacao);

const unidadeController = new UnidadeController();

rotas.post('/', unidadeValidator.criar, unidadeController.criar);
rotas.get('/', unidadeController.listar);
rotas.delete('/:id', unidadeValidator.excluir, unidadeController.excluir);

export default rotas;