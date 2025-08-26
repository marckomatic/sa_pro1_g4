const UserAffinityService = require('../services/userAffinity.service')

class UserAffinityController {
    // agregar afinidad
    static async addAffinity(req, res, next) {
        try {
            const { user_id, category_code } = req.body;
            const affinity = await UserAffinityService.addAffinity(user_id, category_code);
            res.status(201).json(affinity);
        } catch (error) {
            next(error);
        }
    }

    // obtener afinidades de un usuario
    static async getAffinities(req, res, next) {
        try {
            const { user_id } = req.params;
            const affinities = await UserAffinityService.getAffinities(user_id);
            res.status(200).json(affinities);
        } catch (error) {
            next(error);
        }
    }

    // eliminar afinidad
    static async deleteAffinity(req, res, next) {
        try {
            const { user_id, category_code } = req.params;
            const result = await UserAffinityService.deleteAffinity(user_id, category_code);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = UserAffinityController;