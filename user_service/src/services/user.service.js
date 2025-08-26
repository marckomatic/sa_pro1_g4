const User = require('../models/User')
const Profile = require('../models/Profile')

class UserService {
    // crear usuario con perfil opcional
    static async createUser(userData, profileName=null) {
        try {
            // crear usuario
            const user = await User.createUser(userData)

            // crear perfil inicial (si se paso un nombre)
            let profile = null
            if (profileName) {
                profile = await Profile.createProfile(user.id, profileName)
            }
            return { user, profile }
        } catch (error) {
            throw new Error(`Error creando usuario: ${error.message}`)            
        }
    }

    static async validate(email, password) {
        try {
            // crear usuario
            const user = await User.validateUser(email, password)
            return user
        } catch (error) {
            throw new Error(`Error validando usuario: ${error.message}`)            
        }
    }

    // listar todos los usuarios (con perfiles)
    static async getAllUsers() {
        try {
            const users = await User.getAllUsers()
            return users
        } catch (error) {
            throw new Error(`Error obteniendo usuarios: ${error.message}`)
        }
    }

    // obtener usuario por ID (con perfiles)
    static async getUserById(userId) {
        try {
            const user = await User.getUserId(userId)
            if (!user) throw new Error("usuario no encontrado")

            const profiles = await Profile.getProfileByUser(userId)

            return { ...user, profiles }
        } catch (error) {
            throw new Error(`Error obteniendo usuario: ${error.message}`)
        }
    }

    // actualizar usuario
    static async updateUser(userId, updateData) {
        try {
            const updateUser = await User.updateUser(userId, updateData)
            return updateUser
        } catch (error) {
            throw new Error(`Error actualizando usuario: ${error.message}`)
        }
    }

    // eliminar usuario (y sus perfiles)
    static async deleteUser(userId) {
        try {
            const profiles = await Profile.getProfileByUser(userId)
            for (let p of profiles) {
                await Profile.deleteProfile(p.id)
            }

            const deleted = await User.deleteUser(userId)
            return { message: "Usuario y perfiles elminados con exito", ...deleted }
        } catch (error) {
            throw new Error(`Error eliminando usario: ${error.message}`)
        }
    }
}

module.exports = UserService;