const express = require('express')
const router = express.Router()

const PromotionController = require('../controllers/promotion.controller')
const PromotionAssignmentController = require('../controllers/promotionAssignment.controller')

// --------------------- PROMOCIONES ---------------------
// crear una promoción
router.post('/promotions', PromotionController.createPromotion);

// obtener todas las promociones (opcional solo activas)
router.get('/promotions', PromotionController.getPromotions);

// obtener promoción por ID
router.get('/promotions/:id', PromotionController.getPromotionById);

// actualizar promoción
router.put('/promotions/:id', PromotionController.updatePromotion);

// desactivar promoción
router.put('/promotions/:id/deactivate', PromotionController.deactivatePromotion);

// --------------------- ASIGNACIÓN DE PROMOCIONES ---------------------
// asignar promoción a un usuario
router.post('/promotion-assignments', PromotionAssignmentController.assignPromotionToUser);

// obtener promociones asignadas a un usuario
router.get('/users/:userId/promotions', PromotionAssignmentController.getUserPromotions);

// eliminar asignación de promoción
router.delete('/promotion-assignments/:id', PromotionAssignmentController.removePromotionFromUser);

// obtener todos los usuarios con cierta promoción
router.get('/promotions/:promotionId/users', PromotionAssignmentController.getPromotionUsers);

module.exports = router;