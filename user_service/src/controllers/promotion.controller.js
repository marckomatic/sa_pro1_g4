const PromotionService = require('../services/promotion.service')

class PromotionController {
    // crear promoción
    static async createPromotion(req, res, next) {
        try {
            const promoData = req.body;
            const promotion = await PromotionService.createPromotion(promoData);
            res.status(201).json(promotion);
        } catch (err) {
            next(err);
        }
    }

    // obtener todas las promociones
    static async getPromotions(req, res, next) {
        try {
            const { onlyActive } = req.query;
            const promotions = await PromotionService.getPromotions(onlyActive === 'true');
            res.json(promotions);
        } catch (err) {
            next(err);
        }
    }

    // obtener promoción por ID
    static async getPromotionById(req, res, next) {
        try {
            const { id } = req.params;
            const promotion = await PromotionService.getPromotionById(id);
            if (!promotion) return res.status(404).json({ message: "Promoción no encontrada" });
            res.json(promotion);
        } catch (err) {
            next(err);
        }
    }

    // actualizar promoción
    static async updatePromotion(req, res, next) {
        try {
            const { id } = req.params;
            const updates = req.body;
            const updated = await PromotionService.updatePromotion(id, updates);
            res.json(updated);
        } catch (err) {
            next(err);
        }
    }

    // desactivar promoción
    static async deactivatePromotion(req, res, next) {
        try {
            const { id } = req.params;
            const deactivated = await PromotionService.deactivatePromotion(id);
            res.json(deactivated);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = PromotionController;