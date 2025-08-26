// src/controllers/auth.controller.js
import * as UserAPIService from '../services/user.api.service.js';


export const register = async (req, res, next) => {
  const data = req.body;

  // Validaciones básicas (opcional pero recomendado)
  if (!data.email || ! data.password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos' });
  }

  try {
    // 2. Llama al servicio para crear el usuario
    const newUser = await UserAPIService.createUser(data);
    res.status(201).json({ message: 'Usuario registrado con éxito', user: newUser });
  } catch (error) {
    // El error que relanzamos en el servicio es atrapado aquí
    next(error);

    res.status(409).json({ message: error.message });
  }
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos' });
  }

  try {
    // 3. Llama al servicio para validar las credenciales
    const user = await UserAPIService.validateUserCredentials(email, password);
    console.log(user)
    // --- PRÓXIMOS PASOS ---
    // Si el usuario es válido, aquí es donde generaremos los tokens.
    // const { accessToken, refreshToken } = TokenService.generateTokens({ id: user.id });
    // await TokenService.saveRefreshToken(user.id, refreshToken);
    // ----------------------

    res.json({ id: user.id, email: user.email, name: user.first_name, lastname: user.last_name });
  } catch (error) {
    next(error);

    res.status(401).json({ message: error.message });
  }
};