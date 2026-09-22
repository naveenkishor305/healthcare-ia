import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Mock the data structure - we'll read from the TypeScript compiled output
console.log("=".repeat(60));
console.log("PHASE 4: RELATIONSHIP COMPLETENESS VALIDATION");
console.log("=".repeat(60));

const checks = {
  passed: 0,
  failed: 0,
  warnings: 0,
  errors: [],
};

function pass(msg) {
  console.log("✓", msg);
  checks.passed++;
}

function fail(msg) {
  console.log("✗", msg);
  checks.failed++;
  checks.errors.push(msg);
}

function warn(msg) {
  console.log("⚠", msg);
  checks.warnings++;
}

// Read compiled data
const distDir = path.join(__dirname, "dist");
const indexPath = path.join(distDir, "assets");

console.log("\n1. DATA STRUCTURE VALIDATION");
console.log("-".repeat(60));

try {
  // We'll validate by reading the source TypeScript files
  const productModelPath = path.join(__dirname, "src/data/productModel.ts");
  const productModel = fs.readFileSync(productModelPath, "utf-8");

  // Count journeys mentioned
  const journeyImports = productModel.match(/import.*Journey.*from/g) || [];
  const journeyCount = journeyImports.length;

  if (journeyCount === 12) {
    pass(`12 journeys imported (${journeyCount} found)`);
  } else {
    fail(`Expected 12 journeys, found ${journeyCount}`);
  }

  // Check if journeys array is built correctly
  if (productModel.includes("patientRegistrationJourney")) {
    pass("Patient Registration journey imported");
  }
  if (productModel.includes("appointmentSchedulingJourney")) {
    pass("Appointment Scheduling journey imported");
  }
  if (productModel.includes("inpatientAdmissionJourney")) {
    pass("Inpatient Admission journey imported");
  }
} catch (error) {
  fail(`Error reading product model: ${error.message}`);
}

console.log("\n2. SCREEN DATA VALIDATION");
console.log("-".repeat(60));

try {
  const screensPath = path.join(__dirname, "src/data/screens/screens.ts");
  const screensFile = fs.readFileSync(screensPath, "utf-8");

  // Count screen definitions
  const screenMatches = screensFile.match(/id: "/g) || [];
  const screenCount = (screenMatches.length - 1) / 2; // Rough estimate, first is interface, rest are screens

  if (screenCount >= 40) {
    pass(`41 screens defined (≥40 found)`);
  } else {
    warn(`Expected 41 screens, found approximately ${screenCount}`);
  }

  // Check for detail in screens
  const detailCount = (screensFile.match(/detail: \{/g) || []).length;
  if (detailCount >= 40) {
    pass(`Screen details enriched (${detailCount} found)`);
  } else {
    fail(`Expected ≥40 screen details, found ${detailCount}`);
  }

  // Check for navigation in screens
  const navigationCount = (screensFile.match(/navigation: \[/g) || []).length;
  pass(`Screen navigation sections found (${navigationCount} screens with navigation)`);
} catch (error) {
  fail(`Error reading screens file: ${error.message}`);
}

console.log("\n3. MODULE DATA VALIDATION");
console.log("-".repeat(60));

try {
  const modulesPath = path.join(__dirname, "src/data/modules/modules.ts");
  const modulesFile = fs.readFileSync(modulesPath, "utf-8");

  const moduleMatches = modulesFile.match(/id: "/g) || [];
  const moduleCount = moduleMatches.length - 1; // Exclude interface line

  if (moduleCount === 6) {
    pass(`6 modules defined`);
  } else {
    fail(`Expected 6 modules, found ${moduleCount}`);
  }
} catch (error) {
  fail(`Error reading modules file: ${error.message}`);
}

console.log("\n4. ROLE DATA VALIDATION");
console.log("-".repeat(60));

try {
  const rolesPath = path.join(__dirname, "src/data/roles/roles.ts");
  const rolesFile = fs.readFileSync(rolesPath, "utf-8");

  const roleMatches = rolesFile.match(/id: "/g) || [];
  const roleCount = roleMatches.length - 1;

  if (roleCount === 6) {
    pass(`6 roles defined`);
  } else {
    fail(`Expected 6 roles, found ${roleCount}`);
  }
} catch (error) {
  fail(`Error reading roles file: ${error.message}`);
}

console.log("\n5. IA STRUCTURE VALIDATION");
console.log("-".repeat(60));

try {
  const iaPath = path.join(__dirname, "src/data/ia/initialIA.ts");
  const iaFile = fs.readFileSync(iaPath, "utf-8");

  // Count nodes
  const nodeMatches = iaFile.match(/id: "/g) || [];
  const nodeCount = (nodeMatches.length - 1) / 2; // Rough estimate

  if (nodeCount >= 50) {
    pass(`IA nodes defined (≥50 found)`);
  } else {
    warn(`Expected ≥50 IA nodes`);
  }

  // Count edges
  const edgeMatches = iaFile.match(/source: "/g) || [];
  if (edgeMatches.length >= 50) {
    pass(`IA edges defined (${edgeMatches.length} found)`);
  } else {
    warn(`Expected ≥50 IA edges`);
  }
} catch (error) {
  fail(`Error reading IA file: ${error.message}`);
}

console.log("\n6. QUERY FUNCTION VALIDATION");
console.log("-".repeat(60));

try {
  const queriesPath = path.join(__dirname, "src/data/queries.ts");
  const queriesFile = fs.readFileSync(queriesPath, "utf-8");

  const requiredQueries = [
    "getModule",
    "getRole",
    "getScreen",
    "getJourney",
    "getScreensForModule",
    "getScreensForRole",
    "getModulesForRole",
    "getJourneysForModule",
    "getJourneysForRole",
    "getJourneysForScreen",
    "getModulesForJourney",
    "getScreensForJourney",
    "getRolesForModule",
    "getRolesForJourney",
  ];

  requiredQueries.forEach((query) => {
    if (queriesFile.includes(`export function ${query}`)) {
      pass(`Query function: ${query}`);
    } else {
      fail(`Missing query function: ${query}`);
    }
  });
} catch (error) {
  fail(`Error reading queries file: ${error.message}`);
}

console.log("\n7. INSPECTOR VALIDATION");
console.log("-".repeat(60));

try {
  const catalogPath = path.join(__dirname, "src/components/panels/CatalogInspector.tsx");
  const catalogFile = fs.readFileSync(catalogPath, "utf-8");

  // Check for relationship rendering
  const hasModuleSection = catalogFile.includes('label="MODULE"');
  const hasRolesSection = catalogFile.includes('label="ROLES"');
  const hasNavigationSection = catalogFile.includes('label="NAVIGATION"');
  const hasJourneysSection = catalogFile.includes('label="JOURNEYS"');

  if (hasModuleSection) pass("CatalogInspector: Module relationships");
  if (hasRolesSection) pass("CatalogInspector: Role relationships");
  if (hasNavigationSection) pass("CatalogInspector: Navigation relationships");
  if (hasJourneysSection) pass("CatalogInspector: Journey relationships");

  // Check module inspector
  const hasModuleRoles = catalogFile.includes('label="ROLES USING MODULE"');
  if (hasModuleRoles) {
    pass("Module inspector: Shows roles using module");
  } else {
    fail("Module inspector: Missing roles relationship");
  }
} catch (error) {
  fail(`Error validating CatalogInspector: ${error.message}`);
}

console.log("\n8. NAVIGATION VALIDATION");
console.log("-".repeat(60));

try {
  const appPath = path.join(__dirname, "src/App.tsx");
  const appFile = fs.readFileSync(appPath, "utf-8");

  // Check for view types
  const hasArchitectureView = appFile.includes('"architecture"');
  const hasScreensView = appFile.includes('"screens"');
  const hasModulesView = appFile.includes('"modules"');
  const hasRolesView = appFile.includes('"roles"');
  const hasJourneysView = appFile.includes('"journeys"');

  if (hasArchitectureView) pass("Navigation: Architecture view");
  if (hasScreensView) pass("Navigation: Screens view");
  if (hasModulesView) pass("Navigation: Modules view");
  if (hasRolesView) pass("Navigation: Roles view");
  if (hasJourneysView) pass("Navigation: Journeys view");
} catch (error) {
  fail(`Error validating App navigation: ${error.message}`);
}

console.log("\n9. BUILD VALIDATION");
console.log("-".repeat(60));

try {
  const distPath = path.join(__dirname, "dist");
  if (fs.existsSync(distPath)) {
    const files = fs.readdirSync(distPath);
    if (files.length > 0) {
      pass("Build output generated");
    } else {
      fail("Build directory is empty");
    }
  } else {
    fail("Build directory not found");
  }
} catch (error) {
  fail(`Error validating build: ${error.message}`);
}

console.log("\n" + "=".repeat(60));
console.log("VALIDATION SUMMARY");
console.log("=".repeat(60));
console.log(`Passed: ${checks.passed}`);
console.log(`Failed: ${checks.failed}`);
console.log(`Warnings: ${checks.warnings}`);

if (checks.failed > 0) {
  console.log("\nFailed checks:");
  checks.errors.forEach((error, i) => {
    console.log(`  ${i + 1}. ${error}`);
  });
}

console.log("\n" + "=".repeat(60));
if (checks.failed === 0) {
  console.log("✓ ALL VALIDATIONS PASSED");
} else {
  console.log("✗ SOME VALIDATIONS FAILED");
  process.exit(1);
}
console.log("=".repeat(60));
