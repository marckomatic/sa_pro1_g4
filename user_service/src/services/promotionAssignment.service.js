const PromotionAssignment = require('../models/PromotionAssignment')

class PromotionAssigmentService {
    // asignar una promoción a un usuario
    static async assignPromotionToUser({ promotion_id, user_id, scope = "ACCOUNT" }) {
        return await PromotionAssignment.assignPromotionToUser({ promotion_id, user_id, scope })
    }

    // obtener todas las promociones asignadas a un usuario
    static async getUserPromotions(user_id) {
        return await PromotionAssignment.getUserPromotions(user_id)
    }

    // eliminar asignación de promoción (revocar)
    static async removePromotionFromUser(id) {
        return await PromotionAssignment.removePromotionFromUser(id)
    }

    // obtener todos los usuarios con cierta promoción
    static async getPromotionUsers(promotion_id) {
        return await PromotionAssignment.getPromotionUsers(promotion_id)
    }
}

module.exports = PromotionAssigmentService