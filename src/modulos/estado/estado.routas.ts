import { Router } from 'express';
import { autenticacao } from '../../middlewares/autenticacao.middleware';
import { EstadoController } from './estado.controller';
import estadoValidator from './estado.validator';

const rotas = Router();

rotas.use(autenticacao);

const estadoController = new EstadoController();

rotas.post('/', estadoValidator.criarEstado, estadoController.criar);
rotas.get('/', estadoController.listar);

export default rotas;