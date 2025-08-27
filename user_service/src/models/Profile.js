const pool = require('../config/db')

// obtener perfiles de un usuario
exports.getProfileByUser = async (userId) => {
    const [rows] = await pool.query(
        "select * from profiles where user_id = ?",
        [userId]
    )
    return rows
}

// crear perfil (maximo 5 por usuario)
exports.createProfile = async (userId, name) => {
    // validar limite de 5 perfiles
    const [existing] = await pool.query(
        "select count (*) as count from profiles where user_id = ?",
        [userId]
    )

    if (existing[0].count >= 5) {
        throw new Error("Maximo 5 perfiles por usuario")
    }

    const [result] = await pool.query(
        "insert into profiles (user_id, name) values (?, ?)",
        [userId, name]
    )

    return { id: result.insertId, user_id: userId, name }
}

// eliminar perfil
exports.deleteProfile = async (id) => {
    await pool.query("delete from profiles where id = ?", [id])
    return { id }
}

// actualizar perfil
exports.updateProfile = async (id, name) => {
    const [result] = await pool.query(
        "update profiles set name = ? where id = ?",
        [name, id]
    )

    if (result.affectedRows === 0) {
        throw new Error("Perfil no encontrado")
    }

    // devolver el perfil actualizado
    const [rows] = await pool.query("select * from profiles where id = ?", [id])
    return rows[0]
}