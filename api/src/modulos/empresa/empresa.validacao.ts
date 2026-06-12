import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';



const criarEmpresa = celebrate(
  {
    body: Joi.object().keys({
      nome: Joi.string().required(),
      documento: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
    messages,
  },
);

const excluirEmpresa = celebrate(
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
  criarEmpresa,
  excluirEmpresa
}