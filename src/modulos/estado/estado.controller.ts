import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { EstadoService } from './estado.servico';

export class EstadoController {
  async criar(req: Request, res: Response) {
    try {
      const { nome, uf } = req.body;

      const estado = await EstadoService.criar({ nome, uf });

      return res.status(201).json(estado);
    } catch (error) {
      return res.status(500).json({
        mensagem: 'Erro ao cadastrar estado',
      });
    }
  }

  async listar(req: Request, res: Response) {
    const estados = await EstadoService.listar();

    return res.json(estados);
  }

  async excluir(req: Request, res: Response) {
    const id = req.params.id as string;
    const estado = await prisma.estado.findUnique({
      where: {
        id,
      },
    });
    if (!estado) {
      return res.status(404).json({
        mensagem: 'Estado não encontrado',
      });
    }
    await EstadoService.excluir(id);
    return res.status(204).send();
  }
}