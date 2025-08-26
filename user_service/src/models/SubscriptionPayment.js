const pool = require('../config/db')

// crear un pago de suscripcion
exports.createPayment = async ({
    subscription_id,
    amount, 
    currency = "GTQ",
    provider,
    provider_ref = null,
    status,
    paid_at = null,
    failure_reason = null
}) => {
    const [result] = await pool.query(
        `insert into subscription_payments
         (subscription_id, amount, currency, provider, provider_ref, status, paid_at, failure_reason)
         values (?, ?, ?, ?, ?, ?, ?, ?)`,
         [subscription_id, amount, currency, provider, provider_ref, status, paid_at, failure_reason]
    )

    return {
        id: result.insertId,
        subscription_id,
        amount,
        currency,
        provider,
        provider_ref,
        status,
        paid_at,
        failure_reason
    }
}

// obtener pagos de una suscripcion
exports.getPaymentBySubscription = async (subscription_id) => {
    const [rows] = await pool.query(
        "select * from subscription_payments where subscription_id = ?",
        [subscription_id]
    )
    return rows
}

// actualizar estado de un pago
exports.updatePaymentStatus = async (id, status, failure_reason = null) => {
    await pool.query(
        "update subscription_payments set status = ?, failure_reason = ? where id = ?",
        [status, failure_reason, id]
    )
    return { id, status, failure_reason }
}