const SubscriptionPaymentService = require('../services/subscriptionPayment.service')

class SubscriptionPaymentController {
    // crear un pago de suscripción
    static async createPayment(req, res, next) {
        try {
            const paymentData = req.body;
            const payment = await SubscriptionPaymentService.createPayment(paymentData);
            res.status(201).json(payment);
        } catch (err) {
            next(err);
        }
    }

    // obtener todos los pagos de una suscripción
    static async getPaymentsBySubscription(req, res, next) {
        try {
            const subscriptionId = req.params.subscriptionId;
            const payments = await SubscriptionPaymentService.getPaymentsBySubscription(subscriptionId);
            res.json(payments);
        } catch (err) {
            next(err);
        }
    }

    // actualizar estado de un pago
    static async updatePaymentStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status, failure_reason } = req.body;
            const updated = await SubscriptionPaymentService.updatePaymentStatus(id, status, failure_reason);
            res.json(updated);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = SubscriptionPaymentController;