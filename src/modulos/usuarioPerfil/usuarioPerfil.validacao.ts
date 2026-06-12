import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';



const criar = celebrate(
  {
    body: Joi.object().keys({
      usuarioId: Joi.string().required(),
      perfilId: Joi.string().required(),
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
        usuarioId: Joi.string().required(),
        perfilId: Joi.string().required(),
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