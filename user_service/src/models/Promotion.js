const pool = require('../config/db')

// crear una promocion
exports.createPromotion = async ({ 
    name,
    type,
    value,
    start_at,
    end_at,
    active = true
 }) => {
    const [result] = await pool.query(
        `insert into promotions (name, type, value, start_at, end_at, active)
         values (?, ?, ?, ?, ?, ?)`,
         [name, type, value, start_at, end_at, active]
    )

    return {
        id: result.insertId,
        name,
        type,
        value,
        start_at,
        end_at,
        active
    }
}

// obtener todas las promociones (con opcion de filtrar solo activas)
exports.getPromotions = async (onlyActive = false) => {
    let query = "select * from promotions"
    if (onlyActive) {
        query += " where active = 1 and NOW() between start_at and end_at"
    }
    const [rows] = await pool.query(query)
    return rows
}

// obtener promocion por ID
exports.getPromotionById = async (id) => {
    const [rows] = await pool.query(
        "select * from promotions where id = ?",
        [id]
    )
    return rows[0] || null
}

// actualizar promocion
exports.updatePromotion = async (id, updates) => {
    const fields = []
    const values = []

    Object.keys(updates).forEach((key) => {
        fields.push(`${key} = ?`)
        values.push(updates[key])
    })

    if (fields.length === 0) return null

    values.push(id)

    await pool.query(
        `update promotions set ${fields.join(", ")} where id = ?`,
        values
    )

    return { id, ...updates }
}

// desactivar promocion
exports.deactivatePromotion = async (id) => {
    await pool.query(
        "update promotions set active = 0 where id = ?",
        [id]
    )
    return { id, active: false }
}