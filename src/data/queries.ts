import { hospitalOSModel } from "./productModel";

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
