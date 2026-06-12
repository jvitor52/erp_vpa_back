import { isCelebrateError } from 'celebrate';
import { NextFunction, Request, Response } from 'express';

export function errorMiddleware(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (isCelebrateError(error)) {
    const mensagens: string[] = [];

    for (const [, detalhe] of error.details) {
      mensagens.push(...detalhe.details.map(item => item.message));
    }

    return res.status(400).json({
      sucesso: false,
      erros: mensagens,
    });
  }

  return res.status(500).json({
    sucesso: false,
    mensagem: error.message || 'Erro interno do servidor',
  });
}