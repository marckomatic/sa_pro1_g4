const express = require('express')
const router = express.Router()

const UserAffinityController = require('../controllers/userAffinity.controller')
const UserReportController = require('../controllers/userReport.controller')
const ReportActionController = require('../controllers/reportAction.controller')

// --------------------- AFINIDADES ---------------------
// agregar afinidad
router.post('/user-affinities', UserAffinityController.addAffinity);

// obtener afinidades de un usuario
router.get('/users/:user_id/affinities', UserAffinityController.getAffinities);

// eliminar afinidad
router.delete('/user-affinities/:user_id/:category_code', UserAffinityController.deleteAffinity);

// --------------------- REPORTES DE USUARIO ---------------------
// crear un nuevo reporte
router.post('/user-reports', UserReportController.createUserReport);

// obtener todos los reportes de un usuario
router.get('/users/:userId/reports', UserReportController.getUserReports);

// obtener un reporte por ID
router.get('/user-reports/:id', UserReportController.getReportById);

// actualizar estado de un reporte
router.put('/user-reports/:id/status', UserReportController.updateReportStatus);

// eliminar un reporte
router.delete('/user-reports/:id', UserReportController.deleteReport);

// listar reportes por estado
router.get('/user-reports', UserReportController.getReportsByStatus);

// --------------------- ACCIONES SOBRE REPORTES ---------------------
// crear acción sobre un reporte
router.post('/report-actions', ReportActionController.createReportAction);

// obtener todas las acciones de un reporte
router.get('/reports/:reportId/actions', ReportActionController.getActionsByReport);

// obtener acción por ID
router.get('/report-actions/:id', ReportActionController.getActionById);

// eliminar acción
router.delete('/report-actions/:id', ReportActionController.deleteAction);

module.exports = router;