const pool = require('../config/db')

// crear una accion sobre un reporte
exports.createReportAction = async ({ report_id, admin_ref, action, notes }) => {
    const [result] = await pool.query(
        `insert into report_actions (report_id, admin_ref, action, notes)
         values (?, ?, ?, ?)`,
         [report_id, admin_ref, action, notes]
    )

    return {
        id: result.insertId,
        report_id,
        admin_ref,
        action,
        notes
    }
}

// obtener todas las acciones de un reporte
exports.getActionByReporte = async (report_id) => {
    const [rows] = await pool.query(
        "select * from report_actions where report_id = ? order by created_at desc",
        [report_id]
    )
    return rows
}

// obtener accion por ID
exports.getActionById = async (id) => {
    const [rows] = await pool.query(
        "select * from report_actions where id = ?",
        [id]
    )
    return rows[0]
}

// eliminar accion (ej. si fue un registro incorrecto)
exports.deleteAction = async (id) => {
    await pool.query("delete from report_actions where id = ?", [id])
    return { id, deleted: true }
}