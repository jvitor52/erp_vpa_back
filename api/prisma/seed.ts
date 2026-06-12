import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const permissoes = [
  "GERENCIAR_USUARIOS",
  "GERENCIAR_PERFIS",
  "CADASTRAR_CLIENTE",
  "EDITAR_CLIENTE",
  "EXCLUIR_CLIENTE",
  "CADASTRAR_PRODUTO",
  "EDITAR_PRODUTO",
  "EXCLUIR_PRODUTO",
  "REALIZAR_VENDA",
  "CANCELAR_VENDA",
  "CONTAS_RECEBER",
  "CONTAS_PAGAR",
  "GERENCIAR_CAIXA",
  "EMITIR_RELATORIOS",
  "CONFIGURAR_EMPRESA",
];

async function main() {

  console.log("Iniciando Seed...");

  /*
   * Permissões
   */

  for (const codigo of permissoes) {

    await prisma.permissao.upsert({
      where: {
        codigo,
      },
      update: {},
      create: {
        codigo,
        descricao: codigo,
      },
    });
  }

  console.log("Permissões OK");

  /*
   * Empresa
   */

  const empresa = await prisma.empresa.upsert({

    where: {
      documento: "00000000000100",
    },

    update: {},

    create: {
      nome: "Empresa Demonstração",
      documento: "00000000000100",
    },
  });

  console.log("Empresa OK");

  /*
   * Perfil ADMIN
   */

  const perfil = await prisma.perfil.upsert({

    where: {

        empresaId_slug: {

        empresaId: empresa.id,

        slug: "ADMIN",

        },
    },

    update: {},

    create: {

        nome: "Administrador",

        descricao: "Administrador do sistema",

        slug: "ADMIN",

        empresaId: empresa.id,

    },

});

  console.log("Perfil OK");

  /*
   * Perfil x Permissões
   */

  const listaPermissoes = await prisma.permissao.findMany();

  for (const permissao of listaPermissoes) {

    const existe = await prisma.perfilPermissao.findUnique({

      where: {

        perfilId_permissaoId: {

          perfilId: perfil.id,

          permissaoId: permissao.id,
        },
      },
    });

    if (!existe) {

      await prisma.perfilPermissao.create({

        data: {

          perfilId: perfil.id,

          permissaoId: permissao.id,
        },
      });
    }
  }

  console.log("Permissões do perfil OK");

  /*
   * Usuário ADMIN
   */

  const senhaHash = await bcrypt.hash("admin123", 10);

  const usuario = await prisma.usuario.upsert({

    where: {

      empresaId_email: {

        empresaId: empresa.id,

        email: "admin@erp.vpa",

        },
    },

    update: {},

    create: {

      nome: "Administrador",

      email: "admin@erp.vpa",

      senha: senhaHash,

      empresaId: empresa.id,
    },
  });

  console.log("Usuário OK");

  /*
   * Usuário x Perfil
   */

  const usuarioPerfil = await prisma.usuarioPerfil.findUnique({

    where: {

      usuarioId_perfilId: {

        usuarioId: usuario.id,

        perfilId: perfil.id,
      },
    },
  });

  if (!usuarioPerfil) {

    await prisma.usuarioPerfil.create({

      data: {

        usuarioId: usuario.id,

        perfilId: perfil.id,
      },
    });
  }

  console.log("Usuário vinculado ao perfil");

  console.log("Seed concluído!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });