const PromotionAssignmentService = require('../services/promotionAssignment.service')

class PromotionAssignmentController {
    // asignar promoción a un usuario
    static async assignPromotionToUser(req, res, next) {
        try {
            const assignmentData = req.body;
            const assignment = await PromotionAssignmentService.assignPromotionToUser(assignmentData);
            res.status(201).json(assignment);
        } catch (err) {
            next(err);
        }
    }

    // obtener promociones asignadas a un usuario
    static async getUserPromotions(req, res, next) {
        try {
            const { userId } = req.params;
            const promotions = await PromotionAssignmentService.getUserPromotions(userId);
            res.json(promotions);
        } catch (err) {
            next(err);
        }
    }

    // eliminar asignación de promoción
    static async removePromotionFromUser(req, res, next) {
        try {
            const { id } = req.params;
            const removed = await PromotionAssignmentService.removePromotionFromUser(id);
            res.json(removed);
        } catch (err) {
            next(err);
        }
    }

    // obtener todos los usuarios con cierta promoción
    static async getPromotionUsers(req, res, next) {
        try {
            const { promotionId } = req.params;
            const users = await PromotionAssignmentService.getPromotionUsers(promotionId);
            res.json(users);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = PromotionAssignmentController;