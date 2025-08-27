const UserService = require('../services/user.service')
const ProfileService = require('../services/profile.service')

class UserController {
    // listar todos los usuarios (sin perfiles o con perfiles opcionalmente)
    static async getAllUsers(req, res, next) {
        try {
            const users = await UserService.getAllUsers();
            res.json(users);
        } catch (err) {
            next(err);
        }
    }

    // obtener usuario por ID (con perfiles)
    static async getUserById(req, res, next) {
        try {
            const userId = req.params.id;
            const user = await UserService.getUserById(userId);
            res.json(user);
        } catch (err) {
            next(err);
        }
    }



    // crear usuario (con perfil opcional)
    static async createUser(req, res, next) {
        try {
            const { profileName, ...userData } = req.body;
            const result = await UserService.createUser(userData, profileName);
            res.status(201).json(result);
        } catch (err) {
            next(err);
        }
    }

    // actualizar usuario
    static async updateUser(req, res, next) {
        try {
            const userId = req.params.id;
            const updateData = req.body;
            const updatedUser = await UserService.updateUser(userId, updateData);
            res.json(updatedUser);
        } catch (err) {
            next(err);
        }
    }


    // crear usuario (con perfil opcional)
    static async validateUser(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await UserService.validate(email, password);
        
            if(result && result.length > 0){
                res.status(200).json(result[0]);
            }else{
                res.status(404).send({"error" : 'User not found'});
            }
        } catch (err) {
            next(err);
        }
    }


    // eliminar usuario (y sus perfiles)
    static async deleteUser(req, res, next) {
        try {
            const userId = req.params.id;
            const deleted = await UserService.deleteUser(userId);
            res.json(deleted);
        } catch (err) {
            next(err);
        }
    }

    // obtener perfiles de un usuario
    static async getProfiles(req, res, next) {
        try {
            const userId = req.params.userId;
            const profiles = await ProfileService.getProfilesByUser(userId);
            res.json(profiles);
        } catch (err) {
            next(err);
        }
    }

    // crear perfil
    static async createProfile(req, res, next) {
        try {
            const userId = req.params.userId;
            const { name } = req.body;
            const profile = await ProfileService.createProfile(userId, name);
            res.status(201).json(profile);
        } catch (err) {
            next(err);
        }
    }

    // actualizar perfil
    static async updateProfile(req, res, next) {
        try {
            const profileId = req.params.id;
            const { name } = req.body;
            const updated = await ProfileService.updateProfile(profileId, name);
            res.json(updated);
        } catch (err) {
            next(err);
        }
    }

    // eliminar perfil
    static async deleteProfile(req, res, next) {
        try {
            const profileId = req.params.id;
            const deleted = await ProfileService.deleteProfile(profileId);
            res.json(deleted);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = UserController;