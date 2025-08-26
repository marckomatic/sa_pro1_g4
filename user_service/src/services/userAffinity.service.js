const UserAffinity = require('../models/UserAffinity')

class UserAffinityService {
    // agregar una afinidad de usuario
    static async addAffinity(user_id, category_code) {
        return await UserAffinity.addAffinity(user_id, category_code)
    }

    // obtener todas las afinidades de un usuario
    static async getAffinities(user_id) {
        return await UserAffinity.getAffinities(user_id)
    }

    // eliminar una afinidad de usuario
    static async deleteAffinity(user_id, category_code) {
        return await UserAffinity.deleteAffinity(user_id, category_code)
    }
}

module.exports = UserAffinityService;