const pool = require('../config/db')

// agregar una afinidad de usuario
exports.addAffinity = async (user_id, category_code) => {
    const [result] = await pool.query(
        `insert into user_affinities (user_id, category_code) values (?, ?)`,
        [user_id, category_code]
    )
    return { user_id, category_code }
}

// obtener todas las afinidades de un usuario
exports.getAffinities = async (user_id) => {
    const [rows] = await pool.query(
        "select * from user_affinities where user_id = ?",
        [user_id]
    )
    return rows
}

// eliminar una afinidad de usuario
exports.deleteAffinity = async (user_id, category_code) => {
    await pool.query(
        "delete from user_affinities where user_id = ? and category_code = ?",
        [user_id, category_code]
    )
    return { user_id, category_code }
}