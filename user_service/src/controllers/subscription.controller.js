const SubscriptionService = require('../services/subscription.service')

class SubscriptionController {
    // obtener todas las suscripciones de un usuario
    static async getSubscriptionsByUser(req, res, next) {
        try {
            const userId = req.params.userId;
            const subscriptions = await SubscriptionService.getSubscriptionsByUser(userId);
            res.json(subscriptions);
        } catch (err) {
            next(err);
        }
    }

    // crear suscripción
    static async createSubscription(req, res, next) {
        try {
            const subscriptionData = req.body;
            const subscription = await SubscriptionService.createSubscription(subscriptionData);
            res.status(201).json(subscription);
        } catch (err) {
            next(err);
        }
    }

    // actualizar estado de suscripción
    static async updateSubscriptionStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const updated = await SubscriptionService.updateSubscriptionStatus(id, status);
            res.json(updated);
        } catch (err) {
            next(err);
        }
    }

    // eliminar suscripción
    static async deleteSubscription(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await SubscriptionService.deleteSubscription(id);
            res.json(deleted);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = SubscriptionController;