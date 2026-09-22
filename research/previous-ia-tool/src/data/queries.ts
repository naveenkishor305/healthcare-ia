import { hospitalOSModel } from "./productModel";
import { screenWireframes } from "./wireframes/screenWireframes";

export function getModule(id: string) {
  return hospitalOSModel.modules.find(
    (module) => module.id === id,
  );
}

export function getRole(id: string) {
  return hospitalOSModel.roles.find(
    (role) => role.id === id,
  );
}

export function getScreen(id: string) {
  return hospitalOSModel.screens.find(
    (screen) => screen.id === id,
  );
}

export function getJourney(id: string) {
  return hospitalOSModel.journeys.find(
    (journey) => journey.id === id,
  );
}

export function getScreensForModule(moduleId: string) {
  return hospitalOSModel.screens.filter(
    (screen) => screen.moduleId === moduleId,
  );
}

export function getScreensForRole(roleId: string) {
  return hospitalOSModel.screens.filter(
    (screen) => screen.roleIds?.includes(roleId),
  );
}

export function getJourneysForRole(roleId: string) {
  return hospitalOSModel.journeys.filter(
    (journey) => journey.roleId === roleId,
  );
}

export function getJourneysForModule(moduleId: string) {
  return hospitalOSModel.journeys.filter(
    (journey) =>
      journey.steps.some(
        (step) => step.moduleId === moduleId,
      ),
  );
}

export function getJourneysForScreen(screenId: string) {
  return hospitalOSModel.journeys.filter(
    (journey) =>
      journey.steps.some(
        (step) => step.screenId === screenId,
      ),
  );
}

export function getModulesForRole(roleId: string) {
  const moduleIds = new Set(
    hospitalOSModel.journeys
      .filter((journey) => journey.roleId === roleId)
      .flatMap((journey) =>
        journey.steps
          .map((step) => step.moduleId)
          .filter(
            (moduleId): moduleId is string =>
              Boolean(moduleId),
          ),
      ),
  );

  return hospitalOSModel.modules.filter(
    (module) => moduleIds.has(module.id),
  );
}

export function getModulesForJourney(journeyId: string) {
  const journey = getJourney(journeyId);
  if (!journey) return [];

  const moduleIds = new Set(
    journey.steps
      .map((step) => step.moduleId)
      .filter((moduleId): moduleId is string => Boolean(moduleId)),
  );

  return hospitalOSModel.modules.filter(
    (module) => moduleIds.has(module.id),
  );
}

export function getScreensForJourney(journeyId: string) {
  const journey = getJourney(journeyId);
  if (!journey) return [];

  const screenIds = new Set(
    journey.steps
      .map((step) => step.screenId)
      .filter((screenId): screenId is string => Boolean(screenId)),
  );

  return hospitalOSModel.screens.filter(
    (screen) => screenIds.has(screen.id),
  );
}

export function getRolesForModule(moduleId: string) {
  const screens = getScreensForModule(moduleId);
  const roleIds = new Set<string>();

  screens.forEach((screen) => {
    screen.roleIds?.forEach((roleId) => {
      roleIds.add(roleId);
    });
  });

  return hospitalOSModel.roles.filter(
    (role) => roleIds.has(role.id),
  );
}

export function getRolesForJourney(journeyId: string) {
  const journey = getJourney(journeyId);
  if (!journey) return [];

  const roleIds = new Set<string>();
  roleIds.add(journey.roleId);

  journey.steps.forEach((step) => {
    if (step.roleId) {
      roleIds.add(step.roleId);
    }
  });

  return hospitalOSModel.roles.filter(
    (role) => roleIds.has(role.id),
  );
}

export function getNavigationScreens(
  navigationTargets: Array<{ targetScreenId: string; label: string }>,
) {
  return navigationTargets
    .map((nav) => getScreen(nav.targetScreenId))
    .filter(Boolean);
}

export function getScreenModule(screenId: string) {
  const screen = getScreen(screenId);
  if (!screen?.moduleId) return null;
  return getModule(screen.moduleId);
}

export function getScreenWireframe(screenId: string) {
  return screenWireframes.find(
    (wf) => wf.screenId === screenId,
  );
}
