import { Router } from 'express';

import autenticacaoRotas from '../modulos/autenticacao/autenticacao.rotas';
import cidadeRotas from '../modulos/cidade/cidade.rotas';
import clienteRotas from '../modulos/Cliente/cliente.rotas';
import empresaRotas from '../modulos/empresa/empresa.rotas';
import estadoRoutes from '../modulos/estado/estado.routas';
import perfilRotas from '../modulos/Perfil/perfil.rotas';
import permissaoRotas from '../modulos/permissao/permissao.rotas';
import unidadeRotas from '../modulos/unidade/unidade.rotas';
import usuarioPerfilRotas from '../modulos/usuarioPerfil/usuarioPerfil.rotas';

const rotas = Router();

rotas.use('/autenticacao', autenticacaoRotas);
rotas.use('/estado', estadoRoutes);
rotas.use('/cidade', cidadeRotas);  
rotas.use('/empresa', empresaRotas);  
rotas.use('/cliente', clienteRotas);
rotas.use('/unidade', unidadeRotas);
rotas.use('/perfil', perfilRotas);
rotas.use('/usuario-perfil', usuarioPerfilRotas);
rotas.use('/permissao', permissaoRotas);


export default rotas;