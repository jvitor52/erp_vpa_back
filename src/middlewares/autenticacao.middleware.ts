import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

import auth from "../config/auth";
import { prisma } from "../config/prisma";

interface TokenPayload extends JwtPayload {
  sub: string;
  empresaId: string;
}

export async function autenticacao(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      mensagem: "Token não informado.",
    });
  }

  const [, token] = authHeader.split(" ");

  if (!token) {
    return res.status(401).json({
      mensagem: "Token inválido.",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      auth.jwt.secret
    ) as TokenPayload;

    const usuario = await prisma.usuario.findUnique({
      where: {
        id: decoded.sub,
      },
    });

    if (!usuario) {
      return res.status(401).json({
        mensagem: "Usuário não encontrado.",
      });
    }

    if (!usuario.ativo) {
      return res.status(401).json({
        mensagem: "Usuário inativo.",
      });
    }

    res.locals.usuario = {
        id: usuario.id,
        empresaId: usuario.empresaId,
        nome: usuario.nome,
        email: usuario.email,
    };

    next();
  } catch {
    return res.status(401).json({
      mensagem: "Token inválido ou expirado.",
    });
  }
}