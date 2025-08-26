const Profile = require('../models/Profile')

class ProfileService {
    // obtener perfiles de un usuario
    static async getProfilesByUser(userId) {
        return await Profile.getProfileByUser(userId)
    }

    // crear perfil (maximo 5 por usuario)
    static async createProfile(userId, name) {
        return await Profile.createProfile(userId, name)
    }

    // eliminar perfil
    static async deleteProfile(id) {
        return await Profile.deleteProfile(id)
    }
}

module.exports = ProfileService;