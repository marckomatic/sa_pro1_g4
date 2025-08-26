const pool = require('../config/db')

// obtener todas las suscripciones de un usuario
exports.getSubscriptionsByUser = async (user_id) => {
    const [rows] = await pool.query(
        "select * from subscriptions where user_id = ?",
        [user_id]
    )
    return rows
}

// crear una suscripcion para un usuario
exports.createSubscription = async({ user_id, plan_code, start_date, end_date }) => {
    const [result] = await pool.query(
        `insert into subscriptions (user_id, plan_code, start_date, end_date)
         values (?, ?, ?, ?)`,
         [user_id, plan_code, start_date, end_date]
    )
    return { id: result.insertId, user_id, plan_code, start_date, end_date, status: 'ACTIVE' }
}

// actualizar estado de suscripcion
exports.updateSubscriptionStatus = async (id, status) => {
    const [result] = await pool.query(
        `update subscriptions set status = ? where id = ?`,
        [status, id]
    )

    return { id, status }
}

// eliminar suscripcion
exports.deleteSubscription = async (id) => {
    await pool.query(
        "delete from subscriptions where id = ?",
        [id]
    )
    return { id }
}