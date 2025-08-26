const UserReport = require('../models/UserReport')

class UserReportService {
    // crear un nuevo reporte de usuario
    static async createUserReport({ user_id, reason, detail }) {
        return await UserReport.createUserReport({ user_id, reason, detail })
    }

    // obtener todos los reportes de un usuario
    static async getUserReports(user_id) {
        return await UserReport.getUserReports(user_id)
    }

    // obtener un reporte por ID
    static async getReportById(id) {
        return await UserReport.getReportById(id)
    }

    // actualizar estado de un reporte
    static async updateReportStatus(id, status) {
        return await UserReport.updateReportStatus(id, status)
    }

    // eliminar un reporte
    static async deleteReport(id) {
        return await UserReport.deleteReport(id)
    }

    // listar reportes por estado
    static async getReportsByStatus(status) {
        return await UserReport.getReportsByStatus(status)
    }
}

module.exports = UserReportService;