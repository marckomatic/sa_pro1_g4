const express = require('express')
const router = express.Router()
const UserController = require('../controllers/user.controller');

// --------------------- USUARIOS ---------------------
// listar todos los usuarios
router.get('/users', UserController.getAllUsers);

// obtener usuario por ID
router.get('/users/:id', UserController.getUserById);

// crear usuario (opcional con perfil)
router.post('/users', UserController.createUser);

router.post('/users/validate', UserController.validateUser);

// actualizar usuario
router.put('/users/:id', UserController.updateUser);

// eliminar usuario
router.delete('/users/:id', UserController.deleteUser);

// --------------------- PERFILES ---------------------
// obtener perfiles de un usuario
router.get('/users/:userId/profiles', UserController.getProfiles);

// crear un perfil para un usuario
router.post('/users/:userId/profiles', UserController.createProfile);

// actualizar perfil para un usuario
router.put('/profiles/:id', UserController.updateProfile);

// eliminar un perfil
router.delete('/profiles/:id', UserController.deleteProfile);

module.exports = router;