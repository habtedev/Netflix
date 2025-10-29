const Joi = require('joi');

const settingUpdateSchema = Joi.object({
  name: Joi.string().min(2).max(50),
  oldPassword: Joi.string().required(),
  password: Joi.string().min(6).max(128),
  photoURL: Joi.string().uri().allow(''),
});

exports.validateSettingUpdate = (req, res, next) => {
  const { error } = settingUpdateSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};
