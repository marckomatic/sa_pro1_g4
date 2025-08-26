const Subscription = require('../models/Subscription')

class SubscriptionService {
    // obtener suscripciones de un usuario
    static async getSubscriptionsByUser(userId) {
        return await Subscription.getSubscriptionsByUser(userId)
    }

    // crear suscripcion
    static async createSubscription({ user_id, plan_code, start_date, end_date }) {
        return await Subscription.createSubscription({ user_id, plan_code, start_date, end_date })
    }

    // actualizar suscripcion
    static async updateSubscriptionStatus(id, status) {
        return await Subscription.updateSubscriptionStatus(id, status)
    }

    // eliminar suscripcion
    static async deleteSubscription(id) {
        return await Subscription.deleteSubscription(id)
    }
}

module.exports = SubscriptionService;