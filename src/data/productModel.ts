import type { IAArchitecture } from "../types/ia";
import type { UserJourney } from "../types/journey";

import { initialIA } from "./ia/initialIA";
import { patientRegistrationJourney } from "./journeys/patientRegistration";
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
  ],
  architecture: initialIA,
};
