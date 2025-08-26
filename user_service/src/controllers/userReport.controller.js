const UserReportService = require('../services/userReport.service')

class UserReportController {
    // crear un nuevo reporte
    static async createUserReport(req, res, next) {
        try {
            const reportData = req.body;
            const report = await UserReportService.createUserReport(reportData);
            res.status(201).json(report);
        } catch (err) {
            next(err);
        }
    }

    // obtener todos los reportes de un usuario
    static async getUserReports(req, res, next) {
        try {
            const { userId } = req.params;
            const reports = await UserReportService.getUserReports(userId);
            res.json(reports);
        } catch (err) {
            next(err);
        }
    }

    // obtener un reporte por ID
    static async getReportById(req, res, next) {
        try {
            const { id } = req.params;
            const report = await UserReportService.getReportById(id);
            if (!report) return res.status(404).json({ message: "Reporte no encontrado" });
            res.json(report);
        } catch (err) {
            next(err);
        }
    }

    // actualizar estado de un reporte
    static async updateReportStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const updated = await UserReportService.updateReportStatus(id, status);
            res.json(updated);
        } catch (err) {
            next(err);
        }
    }

    // eliminar un reporte
    static async deleteReport(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await UserReportService.deleteReport(id);
            res.json(deleted);
        } catch (err) {
            next(err);
        }
    }

    // listar reportes por estado
    static async getReportsByStatus(req, res, next) {
        try {
            const { status } = req.query;
            const reports = await UserReportService.getReportsByStatus(status);
            res.json(reports);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = UserReportController;