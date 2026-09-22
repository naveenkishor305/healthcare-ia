import { AppRoutes } from "./routes";
import { SessionProvider } from "../state/SessionContext";
import { PatientsProvider } from "../state/PatientsContext";
import { ClinicalProvider } from "../state/ClinicalContext";
import { BillingProvider } from "../state/BillingContext";
import { ToastProvider } from "../state/ToastContext";

export default function App() {
  return (
    <SessionProvider>
      <PatientsProvider>
        <ClinicalProvider>
          <BillingProvider>
            <ToastProvider>
              <AppRoutes />
            </ToastProvider>
          </BillingProvider>
        </ClinicalProvider>
      </PatientsProvider>
    </SessionProvider>
  );
}
