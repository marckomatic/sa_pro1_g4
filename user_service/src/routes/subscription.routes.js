const express = require('express')
const router = express.Router()

const SubscriptionController = require('../controllers/subscription.controller')
const SubscriptionPaymentController = require('../controllers/subscriptionPayment.controller')

// --------------------- SUSCRIPCIONES ---------------------
// obtener todas las suscripciones de un usuario
router.get('/users/:userId/subscriptions', SubscriptionController.getSubscriptionsByUser);

// crear una suscripción
router.post('/subscriptions', SubscriptionController.createSubscription);

// actualizar estado de suscripción
router.put('/subscriptions/:id', SubscriptionController.updateSubscriptionStatus);

// eliminar suscripción
router.delete('/subscriptions/:id', SubscriptionController.deleteSubscription);

// --------------------- PAGOS DE SUSCRIPCIÓN ---------------------
// crear un pago
router.post('/subscriptions/:subscriptionId/payments', SubscriptionPaymentController.createPayment);

// obtener todos los pagos de una suscripción
router.get('/subscriptions/:subscriptionId/payments', SubscriptionPaymentController.getPaymentsBySubscription);

// actualizar estado de un pago
router.put('/payments/:id', SubscriptionPaymentController.updatePaymentStatus);

module.exports = router;