import type { IAArchitecture } from "../types/ia";
import type { UserJourney } from "../types/journey";

import { initialIA } from "./ia/initialIA";
import { patientRegistrationJourney } from "./journeys/patientRegistration";
import { appointmentSchedulingJourney } from "./journeys/appointmentScheduling";
import { outpatientConsultationJourney } from "./journeys/outpatientConsultation";
import { inpatientAdmissionJourney } from "./journeys/inpatientAdmission";
import { emergencyRegistrationJourney } from "./journeys/emergencyRegistration";
import { laboratoryInvestigationJourney } from "./journeys/laboratoryInvestigation";
import { radiologyInvestigationJourney } from "./journeys/radiologyInvestigation";
import { prescriptionMedicationJourney } from "./journeys/prescriptionMedication";
import { pharmacyDispensingJourney } from "./journeys/pharmacyDispensing";
import { billingPaymentJourney } from "./journeys/billingPayment";
import { insuranceClaimProcessingJourney } from "./journeys/insuranceClaimProcessing";
import { patientDischargeJourney } from "./journeys/patientDischarge";
import {
  onlineAppointmentBookingJourney,
  walkInAppointmentBookingJourney,
  callCentreAppointmentBookingJourney,
  whatsappAppointmentBookingJourney,
  mobileAppAppointmentBookingJourney,
  kioskAppointmentBookingJourney,
  referralAppointmentBookingJourney,
  corporateAppointmentBookingJourney,
  teleconsultationBookingJourney,
  homeVisitBookingJourney,
} from "./journeys/scheduling/bookingChannels";
import {
  appointmentReschedulingJourney,
  appointmentCancellationJourney,
  doctorChangeJourney,
  departmentChangeJourney,
  followUpSchedulingJourney,
} from "./journeys/scheduling/appointmentModification";
import {
  doctorAvailabilityManagementJourney,
  slotCreationJourney,
  slotBlockingJourney,
  holidayConfigurationJourney,
  leaveSynchronizationJourney,
  emergencySlotAllocationJourney,
} from "./journeys/scheduling/scheduleManagement";
import {
  waitlistManagementJourney,
  autoSlotReallocationJourney,
  priorityAppointmentHandlingJourney,
  vipAppointmentSchedulingJourney,
  emergencyOverrideJourney,
} from "./journeys/scheduling/queueOptimization";
import {
  existingPatientSearchJourney,
  duplicatePatientDetectionJourney,
  referralValidationJourney,
  insuranceEligibilityCheckJourney,
} from "./journeys/scheduling/validation";
import {
  opdPatientCheckInJourney,
  selfCheckInJourney,
  queueTokenGenerationJourney,
  queueAssignmentJourney,
  queueReassignmentJourney,
  waitingListManagementJourney,
} from "./journeys/opd/arrivalAndQueue";
import {
  nurseAssessmentJourney,
  vitalSignsRecordingJourney,
  chiefComplaintCaptureJourney,
  allergyVerificationJourney,
  medicationReconciliationJourney,
} from "./journeys/opd/nursingIntake";
import {
  physicianConsultationJourney,
  clinicalDocumentationSoapJourney,
  diagnosisRecordingJourney,
  clinicalDecisionSupportJourney,
} from "./journeys/opd/consultation";
import {
  radiologyOrderManagementJourney,
  procedureOrderingJourney,
  prescriptionManagementJourney,
  patientEducationJourney,
} from "./journeys/opd/ordersAndCare";
import {
  internalReferralJourney,
  externalReferralJourney,
  followUpConsultationPlanningJourney,
  opdVisitCompletionJourney,
  opdDischargeVisitClosureJourney,
} from "./journeys/opd/referralAndCompletion";
import {
  emergencyArrivalRapidAssessmentJourney,
  emergencyTriageAssessmentJourney,
  traumaTeamActivationJourney,
  edRegistrationJourney,
  emergencyCheckInTeamAssignmentJourney,
  massCasualtyTriageJourney,
} from "./journeys/emergency/arrivalTriage";
import {
  emergencyNursingAssessmentJourney,
  emergencyVitalSignsMonitoringJourney,
  emergencyPhysicianAssessmentJourney,
  primarySurveyTraumaJourney,
  secondarySurveyTraumaJourney,
  emergencyDiagnosticWorkupJourney,
} from "./journeys/emergency/assessment";
import {
  emergencyMedicationAdministrationJourney,
  bloodBankMassiveTransfusionJourney,
  emergencyBedsideProcedureJourney,
  emergencySpecialistConsultationJourney,
  emergencyClinicalDecisionSupportJourney,
} from "./journeys/emergency/ordersTreatment";
import {
  continuousMonitoringReassessmentJourney,
  observationUnitManagementJourney,
  deteriorationRapidResponseJourney,
  admissionBedRequestJourney,
  emergencyDispositionDecisionJourney,
} from "./journeys/emergency/monitoringDisposition";
import {
  emergencyWardIcuTransferJourney,
  interfacilityTransferJourney,
  emergencyDischargePlanningJourney,
  emergencyDeathDocumentationJourney,
  emergencyEncounterVisitClosureJourney,
} from "./journeys/emergency/transferClosure";
import {
  inpatientAdmissionReceptionJourney,
  wardCheckInBedOccupancyJourney,
  admissionNursingAssessmentJourney,
  admissionPhysicianAssessmentJourney,
  individualizedCarePlanManagementJourney,
} from "./journeys/inpatient/admissionReception";
import {
  dailyWardRoundManagementJourney,
  nursingCareManagementJourney,
  inpatientVitalSignsMonitoringJourney,
  inpatientMedicationManagementJourney,
  inpatientLaboratoryOrderManagementJourney,
} from "./journeys/inpatient/dailyCareOrders";
import {
  inpatientRadiologyOrderManagementJourney,
  inpatientBloodBankTransfusionJourney,
  inpatientProcedureManagementJourney,
  inpatientSpecialistConsultationManagementJourney,
  alliedHealthRehabilitationManagementJourney,
} from "./journeys/inpatient/proceduresConsults";
import {
  nutritionDietManagementJourney,
  inpatientClinicalDocumentationManagementJourney,
  inpatientClinicalDecisionSupportJourney,
  infectionPreventionIsolationManagementJourney,
  fallRiskPatientSafetyManagementJourney,
} from "./journeys/inpatient/nutritionDocumentationSafety";
import {
  rapidResponseDeteriorationManagementJourney,
  icuTransferDecisionManagementJourney,
  internalWardTransferManagementJourney,
  temporaryLeavePassManagementJourney,
  inpatientDischargePlanningManagementJourney,
} from "./journeys/inpatient/escalationTransfer";
import {
  inpatientDischargeManagementJourney,
  inpatientInterfacilityTransferJourney,
  inpatientDeathDocumentationManagementJourney,
  inpatientEncounterCompletionManagementJourney,
  inpatientVisitClosureManagementJourney,
} from "./journeys/inpatient/dischargeClosure";
import {
  surgicalReferralEvaluationManagementJourney,
  surgicalDecisionProcedurePlanningManagementJourney,
  surgicalSchedulingOtBookingManagementJourney,
  preoperativeAssessmentManagementJourney,
  preoperativePreparationOptimizationManagementJourney,
} from "./journeys/surgical/referralPlanning";
import {
  surgicalConsentManagementJourney,
  patientTransferToOtManagementJourney,
  operatingRoomPreparationManagementJourney,
  surgicalSafetyChecklistManagementJourney,
  anesthesiaManagementJourney,
  intraoperativeSurgicalManagementJourney,
} from "./journeys/surgical/preopIntraop";
import {
  surgicalImplantDeviceManagementJourney,
  specimenManagementJourney,
  pacuManagementJourney,
} from "./journeys/surgical/postop";
import {
  icuAdmissionDecisionManagementJourney,
  icuBedAllocationAdmissionManagementJourney,
  icuPatientReceptionHandoverManagementJourney,
  criticalCareAssessmentManagementJourney,
  icuMonitoringObservationManagementJourney,
} from "./journeys/surgical/icuAdmission";
import {
  mechanicalVentilationManagementJourney,
  hemodynamicSupportManagementJourney,
  icuMedicationManagementJourney,
  icuLaboratoryDiagnosticMonitoringManagementJourney,
  icuClinicalDocumentationManagementJourney,
} from "./journeys/surgical/icuCriticalCare";
import {
  icuMultidisciplinaryRoundsManagementJourney,
  icuProcedureManagementJourney,
  icuInfectionPreventionIsolationManagementJourney,
  icuNutritionSupportManagementJourney,
  icuRehabilitationMobilizationManagementJourney,
} from "./journeys/surgical/icuSupport";
import {
  goalsOfCareFamilyCommunicationManagementJourney,
  icuStepDownTransferDecisionManagementJourney,
  icuDischargePlanningManagementJourney,
  icuToWardTransferManagementJourney,
  icuMortalityManagementJourney,
} from "./journeys/surgical/icuTransitionMortality";
import {
  diagnosticOrderManagementJourney,
  laboratoryInvestigationManagementJourney,
  radiologyInvestigationManagementJourney,
  pathologyInvestigationManagementJourney,
  microbiologyInvestigationManagementJourney,
} from "./journeys/diagnostics/diagnosticOrders";
import {
  molecularDiagnosticManagementJourney,
  diagnosticResultReviewManagementJourney,
  criticalResultManagementJourney,
  diagnosticDecisionSupportManagementJourney,
  medicationPrescriptionManagementJourney,
} from "./journeys/diagnostics/decisionSupportResults";
import {
  medicationVerificationSafetyCheckingJourney,
  medicationAdministrationManagementJourney,
  infusionTherapyManagementJourney,
  chemotherapyManagementJourney,
  bloodProductTherapyManagementJourney,
} from "./journeys/diagnostics/medicationTherapies";
import {
  procedureBasedTherapyManagementJourney,
  rehabilitationTherapyManagementJourney,
  chronicDiseaseTreatmentManagementJourney,
  personalizedTreatmentManagementJourney,
  treatmentResponseMonitoringJourney,
} from "./journeys/diagnostics/proceduresChronicCare";
import {
  adverseEventMonitoringJourney,
  therapeuticDrugMonitoringJourney,
  diseaseProgressMonitoringJourney,
  outcomeMeasurementJourney,
  followUpCareManagementJourney,
} from "./journeys/diagnostics/monitoringOutcomes";
import {
  prescriptionIntakeProcessingManagementJourney,
  medicationPrescriptionVerificationManagementJourney,
  clinicalPharmacyReviewManagementJourney,
  medicationDispensingManagementJourney,
  inpatientPharmacyManagementJourney,
} from "./journeys/pharmacy/intakeVerificationReview";
import {
  outpatientPharmacyManagementJourney,
  emergencyPharmacyManagementJourney,
  specialtyPharmacyManagementJourney,
  medicationCompoundingManagementJourney,
  controlledSubstanceManagementJourney,
} from "./journeys/pharmacy/settingBasedDispensing";
import {
  medicationInventoryManagementJourney,
  medicationProcurementManagementJourney,
  medicationBarcodeVerificationManagementJourney,
  medicationLabelingPackagingManagementJourney,
  pharmacyMedicationReconciliationManagementJourney,
} from "./journeys/pharmacy/supplyChainInventory";
import {
  medicationCounselingManagementJourney,
  medicationRefillManagementJourney,
  medicationReturnDisposalManagementJourney,
  medicationRecallManagementJourney,
  medicationAdverseEventManagementJourney,
} from "./journeys/pharmacy/patientSafetyCounseling";
import {
  therapeuticDrugMonitoringDoseOptimizationJourney,
  medicationClinicalDecisionSupportManagementJourney,
  medicationAdministrationSupportJourney,
  pharmacyBillingInsuranceManagementJourney,
  pharmacyQualityManagementJourney,
} from "./journeys/pharmacy/decisionSupportGovernance";
import {
  pharmacyAnalyticsReportingManagementJourney,
  specialtyTreatmentMedicationManagementJourney,
  homeMedicationManagementJourney,
  automatedDispensingSystemManagementJourney,
} from "./journeys/pharmacy/analyticsSpecialtyContinuity";
import {
  patientFinancialRegistrationManagementJourney,
  insuranceEligibilityVerificationManagementJourney,
  patientFinancialCounselingManagementJourney,
  healthcarePriceEstimationManagementJourney,
  patientPaymentCollectionManagementJourney,
} from "./journeys/rcm/patientFinancialAccess";
import {
  priorAuthorizationManagementJourney,
  referralAuthorizationManagementJourney,
  medicalNecessityReviewManagementJourney,
  chargeCaptureManagementJourney,
  clinicalDocumentationImprovementManagementJourney,
} from "./journeys/rcm/authorizationRevenueCapture";
import {
  medicalCodingManagementJourney,
  codingAuditManagementJourney,
  revenueIntegrityManagementJourney,
  claimGenerationManagementJourney,
  claimSubmissionManagementJourney,
} from "./journeys/rcm/codingClaimsGeneration";
import {
  claimValidationScrubbingJourney,
  claimStatusTrackingManagementJourney,
  claimRejectionManagementJourney,
  paymentPostingManagementJourney,
  eraManagementJourney,
} from "./journeys/rcm/claimsLifecycle";
import {
  accountsReceivableManagementJourney,
  patientBillingStatementManagementJourney,
  paymentPlanManagementJourney,
  denialManagementJourney,
} from "./journeys/rcm/receivablesBilling";
import {
  claimAppealManagementJourney,
  underpaymentManagementJourney,
  badDebtManagementJourney,
  payerContractManagementJourney,
  feeScheduleManagementJourney,
} from "./journeys/rcm/recoveryContracts";
import {
  valueBasedPaymentManagementJourney,
  generalLedgerIntegrationManagementJourney,
  financialReconciliationManagementJourney,
  refundManagementJourney,
  creditBalanceManagementJourney,
} from "./journeys/rcm/financialOperations";
import {
  revenueCycleAnalyticsJourney,
  denialAnalyticsPredictionJourney,
  financialForecastingManagementJourney,
  rcmPerformanceManagementJourney,
  aiRevenueOptimizationManagementJourney,
} from "./journeys/rcm/analyticsOptimization";
import {
  supplierRegistrationOnboardingJourney,
  supplierQualificationCredentialManagementJourney,
  supplierPerformanceManagementJourney,
  vendorSourcingManagementJourney,
} from "./journeys/scm/supplierLifecycle";
import {
  rfxManagementJourney,
  supplierEvaluationSelectionJourney,
  procurementContractManagementJourney,
} from "./journeys/scm/sourcingContracts";
import {
  purchaseRequisitionManagementJourney,
  purchaseApprovalWorkflowJourney,
  purchaseOrderManagementJourney,
  blanketPurchaseOrderManagementJourney,
  emergencyProcurementManagementJourney,
  procurementBudgetControlJourney,
} from "./journeys/scm/purchasing";
import {
  goodsReceiptManagementJourney,
  goodsInspectionQualityControlJourney,
  warehousePutawayManagementJourney,
  warehouseInventoryManagementJourney,
  internalStockTransferManagementJourney,
  warehousePickingDispatchJourney,
} from "./journeys/scm/warehouseOperations";
import {
  enterpriseInventoryManagementJourney,
  inventoryReplenishmentManagementJourney,
  inventoryAllocationManagementJourney,
  safetyStockManagementJourney,
  inventoryAdjustmentManagementJourney,
} from "./journeys/scm/inventoryPlanning";
import {
  cycleCountingManagementJourney,
  physicalInventoryManagementJourney,
  inventoryExpiryManagementJourney,
  batchLotSerialManagementJourney,
} from "./journeys/scm/inventoryIntegrity";
import {
  departmentInventoryManagementJourney,
  operatingTheatreSupplyManagementJourney,
  laboratoryInventoryManagementJourney,
  pharmacyInventoryIntegrationJourney,
  medicalConsumablesManagementJourney,
} from "./journeys/scm/departmentSpecializedInventory";
import {
  internalDistributionManagementJourney,
  transportationDeliveryManagementJourney,
  reverseLogisticsManagementJourney,
} from "./journeys/scm/logisticsDistribution";
import {
  threeWayMatchingManagementJourney,
  supplierInvoiceManagementJourney,
  procurementFinancialReconciliationJourney,
} from "./journeys/scm/financialControls";
import {
  supplyChainAnalyticsJourney,
  demandForecastingManagementJourney,
  inventoryOptimizationManagementJourney,
  supplierRiskManagementJourney,
  aiSupplyChainOptimizationJourney,
} from "./journeys/scm/analyticsOptimization";
import {
  nutritionAssessmentManagementJourney,
  therapeuticDietManagementJourney,
} from "./journeys/nutrition/assessmentAndDiet";
import {
  mealPlanningProductionManagementJourney,
  patientMealDistributionManagementJourney,
} from "./journeys/nutrition/mealOperations";
import {
  foodSafetyDietaryComplianceManagementJourney,
  nutritionAnalyticsDietaryOptimizationJourney,
} from "./journeys/nutrition/complianceAnalytics";
import {
  rehabilitationReferralManagementJourney,
  physiotherapyManagementJourney,
} from "./journeys/rehabilitation/referralAndTherapy";
import {
  occupationalTherapyManagementJourney,
  speechLanguageTherapyManagementJourney,
} from "./journeys/rehabilitation/alliedTherapies";
import {
  respiratoryTherapyManagementJourney,
  rehabilitationCarePlanningManagementJourney,
} from "./journeys/rehabilitation/respiratoryAndPlanning";
import { rehabilitationOutcomeManagementJourney } from "./journeys/rehabilitation/outcomes";
import {
  socialWorkReferralManagementJourney,
  patientCounselingPsychosocialSupportManagementJourney,
} from "./journeys/socialCare/referralAndCounseling";
import {
  communityResourceFinancialAssistanceManagementJourney,
  careCoordinationTransitionalCareManagementJourney,
} from "./journeys/socialCare/communityAndTransition";
import { longTermCareHomeCareCoordinationManagementJourney } from "./journeys/socialCare/longTermCare";
import {
  housekeepingRequestManagementJourney,
  environmentalCleaningManagementJourney,
} from "./journeys/environmentalServices/housekeepingAndCleaning";
import {
  isolationRoomCleaningManagementJourney,
  healthcareWasteManagementJourney,
} from "./journeys/environmentalServices/isolationAndWaste";
import {
  roomTurnoverManagementJourney,
  environmentalServicesQualityManagementJourney,
} from "./journeys/environmentalServices/turnoverAndQuality";
import {
  linenInventoryManagementJourney,
  laundryProcessingManagementJourney,
} from "./journeys/linenLaundry/inventoryAndProcessing";
import {
  linenDistributionCollectionManagementJourney,
  contaminatedLinenManagementJourney,
} from "./journeys/linenLaundry/distributionAndContamination";
import { linenLifecycleUtilizationManagementJourney } from "./journeys/linenLaundry/lifecycle";
import {
  medicalEquipmentAssetManagementJourney,
  preventiveMaintenanceManagementJourney,
  correctiveMaintenanceManagementJourney,
} from "./journeys/biomedical/assetAndMaintenance";
import {
  equipmentCalibrationManagementJourney,
  medicalEquipmentSafetyInspectionManagementJourney,
} from "./journeys/biomedical/calibrationAndSafety";
import {
  medicalEquipmentUtilizationManagementJourney,
  biomedicalEngineeringAnalyticsJourney,
} from "./journeys/biomedical/utilizationAndAnalytics";
import {
  facilityAssetManagementJourney,
  facilitiesWorkOrderManagementJourney,
} from "./journeys/facilities/assetAndWorkOrders";
import {
  buildingPreventiveMaintenanceManagementJourney,
  spaceRoomUtilizationManagementJourney,
} from "./journeys/facilities/maintenanceAndSpace";
import {
  energyUtilitiesManagementJourney,
  fireLifeSafetyComplianceManagementJourney,
} from "./journeys/facilities/energyAndSafety";
import {
  physicalAccessControlBadgeManagementJourney,
  visitorManagementJourney,
} from "./journeys/security/accessAndVisitors";
import {
  securityIncidentReportingResponseJourney,
  cctvSurveillanceMonitoringJourney,
} from "./journeys/security/incidentsAndSurveillance";
import {
  securityPatrolManagementJourney,
  duressAlarmWorkplaceViolenceManagementJourney,
} from "./journeys/security/patrolAndDuress";
import { patientTransportRequestDispatchJourney } from "./journeys/transportation/patientTransport";
import {
  specimenSampleCourierTransportJourney,
  equipmentSupplyInternalDeliveryRoutingJourney,
} from "./journeys/transportation/specimenAndDelivery";
import {
  transportFleetEquipmentTrackingJourney,
  transportPerformanceAnalyticsJourney,
} from "./journeys/transportation/fleetAndAnalytics";
import {
  deceasedPatientIntakeBodyStorageManagementJourney,
  autopsyCoordinationDocumentationJourney,
} from "./journeys/mortuary/intakeAndAutopsy";
import {
  deathCertificationFamilyNotificationJourney,
  bodyReleaseFuneralHomeCoordinationJourney,
} from "./journeys/mortuary/certificationAndRelease";
import {
  guestConciergeServicesJourney,
  patientAmenityRequestManagementJourney,
} from "./journeys/hospitality/guestAndAmenity";
import {
  interpreterLanguageServicesJourney,
  patientComplaintGrievanceManagementJourney,
} from "./journeys/hospitality/interpreterAndGrievance";
import {
  patientExperienceSurveyFeedbackJourney,
  volunteerServicesManagementJourney,
} from "./journeys/hospitality/experienceAndVolunteer";
import {
  familyAccommodationLodgingCoordinationJourney,
  hospitalityServicesAnalyticsJourney,
} from "./journeys/hospitality/accommodationAndAnalytics";
import {
  outbreakDetectionInvestigationManagementJourney,
  handHygieneComplianceMonitoringJourney,
} from "./journeys/infectionPrevention/outbreakAndHandHygiene";
import {
  antimicrobialStewardshipProgramManagementJourney,
  ipcRoundingComplianceAuditManagementJourney,
} from "./journeys/infectionPrevention/stewardshipAndRounding";
import {
  pointOfCareEquipmentCheckoutAssignmentJourney,
  equipmentPreUseFunctionalVerificationJourney,
} from "./journeys/clinicalEquipment/checkoutAndPreUse";
import {
  betweenPatientEquipmentReprocessingDisinfectionJourney,
  clinicalEquipmentCompetencyTrainingManagementJourney,
} from "./journeys/clinicalEquipment/reprocessingAndCompetency";
import {
  ancillaryServicesUnifiedPerformanceDashboardJourney,
  crossDepartmentSlaServiceLevelBenchmarkingJourney,
} from "./journeys/ancillaryAnalytics/performanceAndSla";
import {
  ancillaryServicesCostBudgetAnalyticsJourney,
  executiveAncillaryScorecardReportingJourney,
} from "./journeys/ancillaryAnalytics/costAndExecutive";
import {
  organizationStructureGovernanceJourney,
  departmentAdministrationJourney,
} from "./journeys/enterpriseAdministration/orgStructureAndDepartment";
import {
  facilityAdministrationJourney,
  businessUnitAdministrationJourney,
} from "./journeys/enterpriseAdministration/facilityAndBusinessUnit";
import {
  organizationalCalendarManagementJourney,
  enterpriseContactDirectoryJourney,
} from "./journeys/enterpriseAdministration/calendarAndDirectory";
import { modules } from "./modules/modules";
import { roles } from "./roles/roles";
import { screens } from "./screens/screens";

export interface HospitalOSModel {
  modules: typeof modules;
  roles: typeof roles;
  screens: typeof screens;
  journeys: UserJourney[];
  architecture: IAArchitecture;
}

export const hospitalOSModel: HospitalOSModel = {
  modules,
  roles,
  screens,
  journeys: [
    patientRegistrationJourney,
    appointmentSchedulingJourney,
    outpatientConsultationJourney,
    inpatientAdmissionJourney,
    emergencyRegistrationJourney,
    laboratoryInvestigationJourney,
    radiologyInvestigationJourney,
    prescriptionMedicationJourney,
    pharmacyDispensingJourney,
    billingPaymentJourney,
    insuranceClaimProcessingJourney,
    patientDischargeJourney,
    onlineAppointmentBookingJourney,
    walkInAppointmentBookingJourney,
    callCentreAppointmentBookingJourney,
    whatsappAppointmentBookingJourney,
    mobileAppAppointmentBookingJourney,
    kioskAppointmentBookingJourney,
    referralAppointmentBookingJourney,
    corporateAppointmentBookingJourney,
    teleconsultationBookingJourney,
    homeVisitBookingJourney,
    appointmentReschedulingJourney,
    appointmentCancellationJourney,
    doctorChangeJourney,
    departmentChangeJourney,
    followUpSchedulingJourney,
    doctorAvailabilityManagementJourney,
    slotCreationJourney,
    slotBlockingJourney,
    holidayConfigurationJourney,
    leaveSynchronizationJourney,
    emergencySlotAllocationJourney,
    waitlistManagementJourney,
    autoSlotReallocationJourney,
    priorityAppointmentHandlingJourney,
    vipAppointmentSchedulingJourney,
    emergencyOverrideJourney,
    existingPatientSearchJourney,
    duplicatePatientDetectionJourney,
    referralValidationJourney,
    insuranceEligibilityCheckJourney,
    opdPatientCheckInJourney,
    selfCheckInJourney,
    queueTokenGenerationJourney,
    queueAssignmentJourney,
    queueReassignmentJourney,
    waitingListManagementJourney,
    nurseAssessmentJourney,
    vitalSignsRecordingJourney,
    chiefComplaintCaptureJourney,
    allergyVerificationJourney,
    medicationReconciliationJourney,
    physicianConsultationJourney,
    clinicalDocumentationSoapJourney,
    diagnosisRecordingJourney,
    clinicalDecisionSupportJourney,
    radiologyOrderManagementJourney,
    procedureOrderingJourney,
    prescriptionManagementJourney,
    patientEducationJourney,
    internalReferralJourney,
    externalReferralJourney,
    followUpConsultationPlanningJourney,
    opdVisitCompletionJourney,
    opdDischargeVisitClosureJourney,
    emergencyArrivalRapidAssessmentJourney,
    emergencyTriageAssessmentJourney,
    traumaTeamActivationJourney,
    edRegistrationJourney,
    emergencyCheckInTeamAssignmentJourney,
    massCasualtyTriageJourney,
    emergencyNursingAssessmentJourney,
    emergencyVitalSignsMonitoringJourney,
    emergencyPhysicianAssessmentJourney,
    primarySurveyTraumaJourney,
    secondarySurveyTraumaJourney,
    emergencyDiagnosticWorkupJourney,
    emergencyMedicationAdministrationJourney,
    bloodBankMassiveTransfusionJourney,
    emergencyBedsideProcedureJourney,
    emergencySpecialistConsultationJourney,
    emergencyClinicalDecisionSupportJourney,
    continuousMonitoringReassessmentJourney,
    observationUnitManagementJourney,
    deteriorationRapidResponseJourney,
    admissionBedRequestJourney,
    emergencyDispositionDecisionJourney,
    emergencyWardIcuTransferJourney,
    interfacilityTransferJourney,
    emergencyDischargePlanningJourney,
    emergencyDeathDocumentationJourney,
    emergencyEncounterVisitClosureJourney,
    inpatientAdmissionReceptionJourney,
    wardCheckInBedOccupancyJourney,
    admissionNursingAssessmentJourney,
    admissionPhysicianAssessmentJourney,
    individualizedCarePlanManagementJourney,
    dailyWardRoundManagementJourney,
    nursingCareManagementJourney,
    inpatientVitalSignsMonitoringJourney,
    inpatientMedicationManagementJourney,
    inpatientLaboratoryOrderManagementJourney,
    inpatientRadiologyOrderManagementJourney,
    inpatientBloodBankTransfusionJourney,
    inpatientProcedureManagementJourney,
    inpatientSpecialistConsultationManagementJourney,
    alliedHealthRehabilitationManagementJourney,
    nutritionDietManagementJourney,
    inpatientClinicalDocumentationManagementJourney,
    inpatientClinicalDecisionSupportJourney,
    infectionPreventionIsolationManagementJourney,
    fallRiskPatientSafetyManagementJourney,
    rapidResponseDeteriorationManagementJourney,
    icuTransferDecisionManagementJourney,
    internalWardTransferManagementJourney,
    temporaryLeavePassManagementJourney,
    inpatientDischargePlanningManagementJourney,
    inpatientDischargeManagementJourney,
    inpatientInterfacilityTransferJourney,
    inpatientDeathDocumentationManagementJourney,
    inpatientEncounterCompletionManagementJourney,
    inpatientVisitClosureManagementJourney,
    surgicalReferralEvaluationManagementJourney,
    surgicalDecisionProcedurePlanningManagementJourney,
    surgicalSchedulingOtBookingManagementJourney,
    preoperativeAssessmentManagementJourney,
    preoperativePreparationOptimizationManagementJourney,
    surgicalConsentManagementJourney,
    patientTransferToOtManagementJourney,
    operatingRoomPreparationManagementJourney,
    surgicalSafetyChecklistManagementJourney,
    anesthesiaManagementJourney,
    intraoperativeSurgicalManagementJourney,
    surgicalImplantDeviceManagementJourney,
    specimenManagementJourney,
    pacuManagementJourney,
    icuAdmissionDecisionManagementJourney,
    icuBedAllocationAdmissionManagementJourney,
    icuPatientReceptionHandoverManagementJourney,
    criticalCareAssessmentManagementJourney,
    icuMonitoringObservationManagementJourney,
    mechanicalVentilationManagementJourney,
    hemodynamicSupportManagementJourney,
    icuMedicationManagementJourney,
    icuLaboratoryDiagnosticMonitoringManagementJourney,
    icuClinicalDocumentationManagementJourney,
    icuMultidisciplinaryRoundsManagementJourney,
    icuProcedureManagementJourney,
    icuInfectionPreventionIsolationManagementJourney,
    icuNutritionSupportManagementJourney,
    icuRehabilitationMobilizationManagementJourney,
    goalsOfCareFamilyCommunicationManagementJourney,
    icuStepDownTransferDecisionManagementJourney,
    icuDischargePlanningManagementJourney,
    icuToWardTransferManagementJourney,
    icuMortalityManagementJourney,
    diagnosticOrderManagementJourney,
    laboratoryInvestigationManagementJourney,
    radiologyInvestigationManagementJourney,
    pathologyInvestigationManagementJourney,
    microbiologyInvestigationManagementJourney,
    molecularDiagnosticManagementJourney,
    diagnosticResultReviewManagementJourney,
    criticalResultManagementJourney,
    diagnosticDecisionSupportManagementJourney,
    medicationPrescriptionManagementJourney,
    medicationVerificationSafetyCheckingJourney,
    medicationAdministrationManagementJourney,
    infusionTherapyManagementJourney,
    chemotherapyManagementJourney,
    bloodProductTherapyManagementJourney,
    procedureBasedTherapyManagementJourney,
    rehabilitationTherapyManagementJourney,
    chronicDiseaseTreatmentManagementJourney,
    personalizedTreatmentManagementJourney,
    treatmentResponseMonitoringJourney,
    adverseEventMonitoringJourney,
    therapeuticDrugMonitoringJourney,
    diseaseProgressMonitoringJourney,
    outcomeMeasurementJourney,
    followUpCareManagementJourney,
    prescriptionIntakeProcessingManagementJourney,
    medicationPrescriptionVerificationManagementJourney,
    clinicalPharmacyReviewManagementJourney,
    medicationDispensingManagementJourney,
    inpatientPharmacyManagementJourney,
    outpatientPharmacyManagementJourney,
    emergencyPharmacyManagementJourney,
    specialtyPharmacyManagementJourney,
    medicationCompoundingManagementJourney,
    controlledSubstanceManagementJourney,
    medicationInventoryManagementJourney,
    medicationProcurementManagementJourney,
    medicationBarcodeVerificationManagementJourney,
    medicationLabelingPackagingManagementJourney,
    pharmacyMedicationReconciliationManagementJourney,
    medicationCounselingManagementJourney,
    medicationRefillManagementJourney,
    medicationReturnDisposalManagementJourney,
    medicationRecallManagementJourney,
    medicationAdverseEventManagementJourney,
    therapeuticDrugMonitoringDoseOptimizationJourney,
    medicationClinicalDecisionSupportManagementJourney,
    medicationAdministrationSupportJourney,
    pharmacyBillingInsuranceManagementJourney,
    pharmacyQualityManagementJourney,
    pharmacyAnalyticsReportingManagementJourney,
    specialtyTreatmentMedicationManagementJourney,
    homeMedicationManagementJourney,
    automatedDispensingSystemManagementJourney,
    patientFinancialRegistrationManagementJourney,
    insuranceEligibilityVerificationManagementJourney,
    patientFinancialCounselingManagementJourney,
    healthcarePriceEstimationManagementJourney,
    patientPaymentCollectionManagementJourney,
    priorAuthorizationManagementJourney,
    referralAuthorizationManagementJourney,
    medicalNecessityReviewManagementJourney,
    chargeCaptureManagementJourney,
    clinicalDocumentationImprovementManagementJourney,
    medicalCodingManagementJourney,
    codingAuditManagementJourney,
    revenueIntegrityManagementJourney,
    claimGenerationManagementJourney,
    claimSubmissionManagementJourney,
    claimValidationScrubbingJourney,
    claimStatusTrackingManagementJourney,
    claimRejectionManagementJourney,
    paymentPostingManagementJourney,
    eraManagementJourney,
    accountsReceivableManagementJourney,
    patientBillingStatementManagementJourney,
    paymentPlanManagementJourney,
    denialManagementJourney,
    claimAppealManagementJourney,
    underpaymentManagementJourney,
    badDebtManagementJourney,
    payerContractManagementJourney,
    feeScheduleManagementJourney,
    valueBasedPaymentManagementJourney,
    generalLedgerIntegrationManagementJourney,
    financialReconciliationManagementJourney,
    refundManagementJourney,
    creditBalanceManagementJourney,
    revenueCycleAnalyticsJourney,
    denialAnalyticsPredictionJourney,
    financialForecastingManagementJourney,
    rcmPerformanceManagementJourney,
    aiRevenueOptimizationManagementJourney,
    supplierRegistrationOnboardingJourney,
    supplierQualificationCredentialManagementJourney,
    supplierPerformanceManagementJourney,
    vendorSourcingManagementJourney,
    rfxManagementJourney,
    supplierEvaluationSelectionJourney,
    procurementContractManagementJourney,
    purchaseRequisitionManagementJourney,
    purchaseApprovalWorkflowJourney,
    purchaseOrderManagementJourney,
    blanketPurchaseOrderManagementJourney,
    emergencyProcurementManagementJourney,
    procurementBudgetControlJourney,
    goodsReceiptManagementJourney,
    goodsInspectionQualityControlJourney,
    warehousePutawayManagementJourney,
    warehouseInventoryManagementJourney,
    internalStockTransferManagementJourney,
    warehousePickingDispatchJourney,
    enterpriseInventoryManagementJourney,
    inventoryReplenishmentManagementJourney,
    inventoryAllocationManagementJourney,
    safetyStockManagementJourney,
    inventoryAdjustmentManagementJourney,
    cycleCountingManagementJourney,
    physicalInventoryManagementJourney,
    inventoryExpiryManagementJourney,
    batchLotSerialManagementJourney,
    departmentInventoryManagementJourney,
    operatingTheatreSupplyManagementJourney,
    laboratoryInventoryManagementJourney,
    pharmacyInventoryIntegrationJourney,
    medicalConsumablesManagementJourney,
    internalDistributionManagementJourney,
    transportationDeliveryManagementJourney,
    reverseLogisticsManagementJourney,
    threeWayMatchingManagementJourney,
    supplierInvoiceManagementJourney,
    procurementFinancialReconciliationJourney,
    supplyChainAnalyticsJourney,
    demandForecastingManagementJourney,
    inventoryOptimizationManagementJourney,
    supplierRiskManagementJourney,
    aiSupplyChainOptimizationJourney,
    nutritionAssessmentManagementJourney,
    therapeuticDietManagementJourney,
    mealPlanningProductionManagementJourney,
    patientMealDistributionManagementJourney,
    foodSafetyDietaryComplianceManagementJourney,
    nutritionAnalyticsDietaryOptimizationJourney,
    rehabilitationReferralManagementJourney,
    physiotherapyManagementJourney,
    occupationalTherapyManagementJourney,
    speechLanguageTherapyManagementJourney,
    respiratoryTherapyManagementJourney,
    rehabilitationCarePlanningManagementJourney,
    rehabilitationOutcomeManagementJourney,
    socialWorkReferralManagementJourney,
    patientCounselingPsychosocialSupportManagementJourney,
    communityResourceFinancialAssistanceManagementJourney,
    careCoordinationTransitionalCareManagementJourney,
    longTermCareHomeCareCoordinationManagementJourney,
    housekeepingRequestManagementJourney,
    environmentalCleaningManagementJourney,
    isolationRoomCleaningManagementJourney,
    healthcareWasteManagementJourney,
    roomTurnoverManagementJourney,
    environmentalServicesQualityManagementJourney,
    linenInventoryManagementJourney,
    laundryProcessingManagementJourney,
    linenDistributionCollectionManagementJourney,
    contaminatedLinenManagementJourney,
    linenLifecycleUtilizationManagementJourney,
    medicalEquipmentAssetManagementJourney,
    preventiveMaintenanceManagementJourney,
    correctiveMaintenanceManagementJourney,
    equipmentCalibrationManagementJourney,
    medicalEquipmentSafetyInspectionManagementJourney,
    medicalEquipmentUtilizationManagementJourney,
    biomedicalEngineeringAnalyticsJourney,
    facilityAssetManagementJourney,
    facilitiesWorkOrderManagementJourney,
    buildingPreventiveMaintenanceManagementJourney,
    spaceRoomUtilizationManagementJourney,
    energyUtilitiesManagementJourney,
    fireLifeSafetyComplianceManagementJourney,
    physicalAccessControlBadgeManagementJourney,
    visitorManagementJourney,
    securityIncidentReportingResponseJourney,
    cctvSurveillanceMonitoringJourney,
    securityPatrolManagementJourney,
    duressAlarmWorkplaceViolenceManagementJourney,
    patientTransportRequestDispatchJourney,
    specimenSampleCourierTransportJourney,
    equipmentSupplyInternalDeliveryRoutingJourney,
    transportFleetEquipmentTrackingJourney,
    transportPerformanceAnalyticsJourney,
    deceasedPatientIntakeBodyStorageManagementJourney,
    autopsyCoordinationDocumentationJourney,
    deathCertificationFamilyNotificationJourney,
    bodyReleaseFuneralHomeCoordinationJourney,
    guestConciergeServicesJourney,
    patientAmenityRequestManagementJourney,
    interpreterLanguageServicesJourney,
    patientComplaintGrievanceManagementJourney,
    patientExperienceSurveyFeedbackJourney,
    volunteerServicesManagementJourney,
    familyAccommodationLodgingCoordinationJourney,
    hospitalityServicesAnalyticsJourney,
    outbreakDetectionInvestigationManagementJourney,
    handHygieneComplianceMonitoringJourney,
    antimicrobialStewardshipProgramManagementJourney,
    ipcRoundingComplianceAuditManagementJourney,
    pointOfCareEquipmentCheckoutAssignmentJourney,
    equipmentPreUseFunctionalVerificationJourney,
    betweenPatientEquipmentReprocessingDisinfectionJourney,
    clinicalEquipmentCompetencyTrainingManagementJourney,
    ancillaryServicesUnifiedPerformanceDashboardJourney,
    crossDepartmentSlaServiceLevelBenchmarkingJourney,
    ancillaryServicesCostBudgetAnalyticsJourney,
    executiveAncillaryScorecardReportingJourney,
    organizationStructureGovernanceJourney,
    departmentAdministrationJourney,
    facilityAdministrationJourney,
    businessUnitAdministrationJourney,
    organizationalCalendarManagementJourney,
    enterpriseContactDirectoryJourney,
  ],
  architecture: initialIA,
};


