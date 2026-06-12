import { Router } from 'express';
import { autenticacao } from '../../middlewares/autenticacao.middleware';
import { PerfilController } from './perfil.controller';
import perfilValidacao from './perfil.validacao';

const rotas = Router();

rotas.use(autenticacao);

const perfilController = new PerfilController();

rotas.post('/', perfilValidacao.criar, perfilController.criar);
rotas.get('/', perfilController.listar);
rotas.delete('/:id', perfilValidacao.excluir, perfilController.excluir);

export default rotas;