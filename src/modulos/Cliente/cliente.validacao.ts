import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';

const criar = celebrate(
  {
    body: Joi.object().keys({
        nome: Joi.string().required(),
        documento: Joi.string().required(),
        cidadeId: Joi.string().required(),
        empresaId: Joi.string().required(),
        telefone: Joi.string().optional(),
        email: Joi.string().email().optional(),
    }),
  },
  {
    abortEarly: false,
    messages,
  },
);

const excluir = celebrate(
  {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
  },
    {
    abortEarly: false,
    messages,
  },
);

export default {
  criar,
  excluir
}