import { Router } from 'express';
import { autenticacao } from '../../middlewares/autenticacao.middleware';
import { UsuarioPerfilController } from './usuarioPerfil.controller';
import usuarioPerfilValidator from './usuarioPerfil.validacao';

const rotas = Router();

rotas.use(autenticacao);

const usuarioPerfilController = new UsuarioPerfilController();

rotas.post('/', usuarioPerfilValidator.criar, usuarioPerfilController.criar);
rotas.get('/', usuarioPerfilController.listar);
rotas.delete('/:usuarioId/:perfilId', usuarioPerfilValidator.excluir, usuarioPerfilController.excluir);

export default rotas;