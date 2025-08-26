const pool = require('../config/db')

// crear un nuevo reporte de usuario
exports.createUserReport = async ({ user_id, reason, detail }) => {
    const [result] = await pool.query(
        `insert into user_reports (user_id, reason, detail)
         values (?, ?, ?)`,
         [user_id, reason, detail]
    )

    return {
        id: result.insertId,
        user_id,
        reason,
        detail,
        status: "OPEN"
    }
}

// obtener reportes de un usuario especifico
exports.getUserReports = async (user_id) => {
    const [rows] = await pool.query(
        "select * from user_reports where user_id = ? order by created_at desc",
        [user_id]
    )
    return rows
}

// obtener un reporte por ID
exports.getReportById = async (id) => {
    const [rows] = await pool.query(
        "select * from user_reports where id = ?",
        [id]
    )
    return rows[0]
}

// actualizar estado de un reporte (ej. OPEN -> IN_REVIEW -> RESOLVED)
exports.updateReportStatus = async (id, status) => {
    await pool.query(
        `update user_reports
         set status = ?, updated_at = CURRENT_TIMESTAMP
         where id = ?`,
         [status, id]
    )
    return { id, status }
}

// eliminar reporte (ej. en caso de error o limpieza de datos)
exports.deleteReport = async (id) => {
    await pool.query("delete from user_reports where id = ?", [id])
    return { id, deleted: true }
}

// lista reportes por estado
exports.getReportsByStatus = async (status) => {
    const [rows] = await pool.query(
        "select * from user_reports where status = ? order by created_at desc",
        [status]
    )
    return rows
}