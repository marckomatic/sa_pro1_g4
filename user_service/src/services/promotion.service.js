const Promotion = require('../models/Promotion')

class PromotionService {
    // crear una promoción
    static async createPromotion(promoData) {
        return await Promotion.createPromotion(promoData)
    }

    // obtener todas las promociones (opcional solo activas)
    static async getPromotions(onlyActive = false) {
        return await Promotion.getPromotions(onlyActive)
    }

    // obtener promoción por ID
    static async getPromotionById(id) {
        return await Promotion.getPromotionById(id)
    }

    // actualizar promoción
    static async updatePromotion(id, updates) {
        return await Promotion.updatePromotion(id, updates)
    }

    // desactivar promoción
    static async deactivatePromotion(id) {
        return await Promotion.deactivatePromotion(id)
    }
}

module.exports = PromotionService;