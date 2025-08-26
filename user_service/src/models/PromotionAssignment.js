const pool = require('../config/db')

// asignar una promocion a un usuario
exports.assignPromotionToUser = async ({
    promotion_id,
    user_id,
    scope = "ACCOUNT"
}) => {
    const [result] = await pool.query(
        `insert into promotion_assigment (promotion_id, user_id, scope)
         values (?, ?, ?)`,
         [promotion_id, user_id, scope]
    )

    return {
        id: result.insertId,
        promotion_id,
        user_id,
        scope
    }
}

// obtener promociones asignadas a un usuario
exports.getUserPromotions = async (user_id) => {
    const [rows] = await pool.query(
        `select pa.*, p.name, p.type, p.value, p.start_at, p.end_at, p.active
         from promotion_assigments pa
         inner join promotions p on pa.promotion_id = p.id
         where pa.user_id = ?`,
         [user_id]
    )

    return rows
}

// eliminar asignacion de promocion (ej. revocar)
exports.removePromotionFromUser = async (id) => {
    await pool.query(
        "delete from promotion_assigments where id = ?",
        [id]
    )

    return { id, removed: true }
}

// obtener todos los usuarios con cierta promocion
exports.getPromotionUsers = async (promotion_id) => {
    const [rows] = await pool.query(
        `select pa.*, u.first_name, u.last_name, u.email
         from promotion_assigments pa
         inner join users u on pa.user_id = u.id
         where pa.promotion_id = ?`,
         [promotion_id]
    )

    return rows
}