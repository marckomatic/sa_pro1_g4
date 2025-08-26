const ReportAction = require('../models/ReportAction')

class ReportActionService {
    // crear una acción sobre un reporte
    static async createReportAction({ report_id, admin_ref, action, notes }) {
        return await ReportAction.createReportAction({ report_id, admin_ref, action, notes })
    }

    // obtener todas las acciones de un reporte
    static async getActionsByReport(report_id) {
        return await ReportAction.getActionByReporte(report_id)
    }

    // obtener acción por ID
    static async getActionById(id) {
        return await ReportAction.getActionById(id)
    }

    // eliminar acción
    static async deleteAction(id) {
        return await ReportAction.deleteAction(id)
    }
}

module.exports = ReportActionService;