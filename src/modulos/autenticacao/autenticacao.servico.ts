import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import auth from "../../config/auth";
import { prisma } from "../../config/prisma";

interface IRequest {
  empresa: string;
  email: string;
  senha: string;
}


export class AutenticacaoServico{
  static async login({ empresa, email, senha }: IRequest) {
    /*
     * Empresa
     */

    const empresaEncontrada = await prisma.empresa.findUnique({
      where: {
        id: empresa,
      },
    });

    if (!empresaEncontrada) {
      throw new Error("Empresa não encontrada.");
    }

    /*
     * Usuário
     */

    const usuario = await prisma.usuario.findUnique({
      where: {
        empresaId_email: {
          empresaId: empresaEncontrada.id,
          email,
        },
      },

      include: {
        perfis: {
          include: {
            perfil: {
              include: {
                permissoes: {
                  include: {
                    permissao: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!usuario) {
      throw new Error("Usuário ou senha inválidos.");
    }

    /*
     * Usuário ativo
     */

    if (!usuario.ativo) {
      throw new Error("Usuário inativo.");
    }

    /*
     * Senha
     */

    const senhaValida = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaValida) {
      throw new Error("Usuário ou senha inválidos.");
    }

    /*
     * Perfis
     */

    const perfis = usuario.perfis.map(
      (item) => item.perfil.nome
    );

    /*
     * Permissões
     */

    const permissoes: string[] = [];

    usuario.perfis.forEach((usuarioPerfil) => {
      usuarioPerfil.perfil.permissoes.forEach(
        (perfilPermissao) => {
          permissoes.push(
            perfilPermissao.permissao.codigo
          );
        }
      );
    });

    const permissoesUnicas = [...new Set(permissoes)];

    /*
     * JWT
     */

    const token = jwt.sign(
      {
        sub: usuario.id,
        empresaId: empresaEncontrada.id,
      },
      auth.jwt.secret,
      {
        expiresIn: auth.jwt.expiresIn,
      }
    );

    /*
     * Retorno
     */

    return {
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        ativo: usuario.ativo,
      },

      empresa: {
        id: empresaEncontrada.id,
        nome: empresaEncontrada.nome,
        documento: empresaEncontrada.documento,
      },

      perfis,

      permissoes: permissoesUnicas,

      token,
    };
  }
}