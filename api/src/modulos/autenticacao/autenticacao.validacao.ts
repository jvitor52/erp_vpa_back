import { celebrate, Joi } from "celebrate";
import { messages } from "joi-translation-pt-br";

const login = celebrate(
  {
    body: Joi.object({
      empresa: Joi.string().required(),
      email: Joi.string().email().required(),
      senha: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
    messages,
  }
);

export default {

    login,

};