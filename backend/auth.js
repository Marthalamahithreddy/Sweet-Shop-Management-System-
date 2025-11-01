const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const secret = process.env.JWT_SECRET;

const hashPass = async (pass) => bcrypt.hash(pass, 10);
const comparePass = async (pass, hash) => bcrypt.compare(pass, hash);

const generateToken = (user) => jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '1h' });

module.exports = { hashPass, comparePass, generateToken };