// utils/validateAuth.js
const Joi = require('joi');


const authSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(2).max(30), // optional for login
});

const forgotSchema = Joi.object({
  email: Joi.string().email().required(),
});

function validateAuth(data) {
  return authSchema.validate(data);
}

function validateForgot(data) {
  return forgotSchema.validate(data);
}

module.exports = validateAuth;
module.exports.validateForgot = validateForgot;
