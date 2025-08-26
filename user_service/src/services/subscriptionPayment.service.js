const SubscriptionPayment = require('../models/SubscriptionPayment')

class SubscriptionPaymentService {
    // crear un pago de suscripcion
    static async createPayment(paymentData) {
        return await SubscriptionPayment.createPayment(paymentData)
    }

    // obtener todos los pagos de una suscripción
    static async getPaymentsBySubscription(subscription_id) {
        return await SubscriptionPayment.getPaymentBySubscription(subscription_id)
    }

    // actualizar estado de un pago
    static async updatePaymentStatus(id, status, failure_reason = null) {
        return await SubscriptionPayment.updatePaymentStatus(id, status, failure_reason)
    }
}

module.exports = SubscriptionPaymentService;