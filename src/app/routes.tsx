import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import { AppShell } from "../layouts/AppShell";
import { LoginPage } from "../modules/auth/LoginPage";
import { OverviewPage } from "../modules/dashboard/OverviewPage";
import { PatientListPage } from "../modules/patients/PatientListPage";
import { RegisterPatientPage } from "../modules/patients/RegisterPatientPage";
import { PatientProfilePage } from "../modules/patients/PatientProfilePage";
import { AdminPage } from "../modules/admin/AdminPage";
import { ClinicalWorklistPage } from "../modules/clinical/ClinicalWorklistPage";
import { ClinicalRecordPage } from "../modules/clinical/ClinicalRecordPage";
import { DiagnosticsWorklistPage } from "../modules/diagnostics/DiagnosticsWorklistPage";
import { PharmacyWorklistPage } from "../modules/pharmacy/PharmacyWorklistPage";
import { BillingWorklistPage } from "../modules/billing/BillingWorklistPage";
import { LegacyIAPage } from "../modules/legacy/LegacyIAPage";
import { useSession } from "../state/SessionContext";

/** Sends visitors to the workspace or the role-selection login. */
function RootRedirect() {
  const { isAuthenticated } = useSession();
  return <Navigate to={isAuthenticated ? "/app" : "/login"} replace />;
}

/** Redirects unauthenticated users to the role-selection login. */
function RequireSession({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useSession();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

/** Keeps signed-in users out of the login screen. */
function RedirectIfAuthenticated({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useSession();
  if (isAuthenticated) return <Navigate to="/app" replace />;
  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/legacy" element={<LegacyIAPage />} />
      <Route
        path="/login"
        element={
          <RedirectIfAuthenticated>
            <LoginPage />
          </RedirectIfAuthenticated>
        }
      />
      <Route
        path="/app"
        element={
          <RequireSession>
            <AppShell>
              <Outlet />
            </AppShell>
          </RequireSession>
        }
      >
        <Route index element={<OverviewPage />} />
        <Route path="patients" element={<PatientListPage />} />
        <Route path="patients/register" element={<RegisterPatientPage />} />
        <Route path="patients/:mrn" element={<PatientProfilePage />} />
        <Route path="clinical" element={<ClinicalWorklistPage />} />
        <Route path="clinical/:mrn" element={<ClinicalRecordPage />} />
        <Route path="diagnostics" element={<DiagnosticsWorklistPage />} />
        <Route path="pharmacy" element={<PharmacyWorklistPage />} />
        <Route path="billing" element={<BillingWorklistPage />} />
        <Route path="settings" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
