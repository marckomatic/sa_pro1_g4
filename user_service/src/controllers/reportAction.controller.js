const ReportActionService = require('../services/reportAction.service')

class ReportActionController {
    // crear acción sobre un reporte
    static async createReportAction(req, res, next) {
        try {
            const actionData = req.body;
            const action = await ReportActionService.createReportAction(actionData);
            res.status(201).json(action);
        } catch (err) {
            next(err);
        }
    }

    // obtener todas las acciones de un reporte
    static async getActionsByReport(req, res, next) {
        try {
            const { reportId } = req.params;
            const actions = await ReportActionService.getActionsByReport(reportId);
            res.json(actions);
        } catch (err) {
            next(err);
        }
    }

    // obtener acción por ID
    static async getActionById(req, res, next) {
        try {
            const { id } = req.params;
            const action = await ReportActionService.getActionById(id);
            if (!action) return res.status(404).json({ message: "Acción no encontrada" });
            res.json(action);
        } catch (err) {
            next(err);
        }
    }

    // eliminar acción
    static async deleteAction(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await ReportActionService.deleteAction(id);
            res.json(deleted);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = ReportActionController;