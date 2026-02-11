/**
 * FeastQR E2E Testing Module
 *
 * Complete end-to-end testing automation that goes through the UI,
 * interacts with forms, and verifies data is correctly saved to the database.
 *
 * @example
 * ```typescript
 * import { runTests, testUser, italianRestaurantFixture } from '~/e2e';
 *
 * // Run all tests
 * await runTests();
 *
 * // Or use specific test data
 * const results = await runTests({
 *   testFiles: ['src/e2e/tests/restaurant-creation.spec.ts'],
 *   headless: false
 * });
 * ```
 */

// Test Runner
export {
  runTests,
  runAllTests,
  runSmokeTests,
  runRestaurantCreationTests,
  debugTest,
  generateReport,
  saveResults,
  isPlaywrightInstalled,
  installBrowsers,
} from "./runner";

export type { TestRunnerOptions, TestResults } from "./runner";

// UI Helpers
export {
  AuthHelpers,
  RestaurantHelpers,
  CategoryHelpers,
  DishHelpers,
  BusinessHoursHelpers,
  UIHelpers,
  FeastQRHelpers,
} from "./utils/ui-helpers";

export type {
  LoginCredentials,
  RestaurantFormData,
  CategoryFormData,
  DishFormData,
  BusinessHoursData,
} from "./utils/ui-helpers";

// Database Verification
export {
  verifyRestaurantExists,
  verifyCategoryExists,
  verifyDishExists,
  getRestaurantFullData,
  cleanupTestData,
  verifyBusinessHours,
  prisma,
} from "./utils/database-verification";

export type {
  RestaurantVerificationData,
  CategoryVerificationData,
  DishVerificationData,
} from "./utils/database-verification";

// Test Fixtures
export {
  testUser,
  italianRestaurantFixture,
  burgerRestaurantFixture,
  minimalRestaurantFixture,
  multilingualRestaurantFixture,
  invalidRestaurantData,
  getUniqueRestaurantName,
  generateTestRestaurantData,
} from "./fixtures/test-data";

export type { TestRestaurantConfig } from "./fixtures/test-data";
