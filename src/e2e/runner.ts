/**
 * E2E Test Runner
 * Provides utilities for running tests with custom configurations
 */

import { execSync } from "child_process";
import * as path from "path";
import * as fs from "fs";

export interface TestRunnerOptions {
  testFiles?: string[];
  headless?: boolean;
  workers?: number;
  reporter?: string;
  timeout?: number;
  grep?: string;
  updateSnapshots?: boolean;
  trace?: boolean;
}

export interface TestResults {
  success: boolean;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  output: string;
}

/**
 * Run Playwright tests with custom options
 */
export async function runTests(
  options: TestRunnerOptions = {},
): Promise<TestResults> {
  const startTime = Date.now();

  const {
    testFiles = [],
    headless = true,
    workers = 1,
    reporter = "list",
    timeout = 60000,
    grep,
    updateSnapshots = false,
    trace = false,
  } = options;

  // Build command arguments
  const args: string[] = ["npx", "playwright", "test"];

  // Add test files
  if (testFiles.length > 0) {
    args.push(...testFiles);
  }

  // Add options
  if (headless) args.push("--headed");
  if (workers) args.push(`--workers=${workers}`);
  if (reporter) args.push(`--reporter=${reporter}`);
  if (timeout) args.push(`--timeout=${timeout}`);
  if (grep) args.push(`--grep="${grep}"`);
  if (updateSnapshots) args.push("--update-snapshots");
  if (trace) args.push("--trace=on");

  try {
    console.log(`🧪 Running tests: ${args.join(" ")}\n`);

    const output = execSync(args.join(" "), {
      encoding: "utf-8",
      stdio: "pipe",
      cwd: process.cwd(),
    });

    const duration = Date.now() - startTime;

    // Parse results from output
    const results = parseTestResults(output);

    return {
      success: results.failed === 0,
      ...results,
      duration,
      output,
    };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    const output = error.stdout || error.message || "";
    const results = parseTestResults(output);

    return {
      success: false,
      ...results,
      duration,
      output,
    };
  }
}

/**
 * Parse test results from Playwright output
 */
function parseTestResults(
  output: string,
): Pick<TestResults, "passed" | "failed" | "skipped"> {
  // Match patterns like "5 passed", "2 failed", "1 skipped"
  const passedMatch = output.match(/(\d+) passed/);
  const failedMatch = output.match(/(\d+) failed/);
  const skippedMatch = output.match(/(\d+) skipped/);

  return {
    passed: passedMatch && passedMatch[1] ? parseInt(passedMatch[1], 10) : 0,
    failed: failedMatch && failedMatch[1] ? parseInt(failedMatch[1], 10) : 0,
    skipped:
      skippedMatch && skippedMatch[1] ? parseInt(skippedMatch[1], 10) : 0,
  };
}

/**
 * Run specific test suite
 */
export async function runRestaurantCreationTests(): Promise<TestResults> {
  return runTests({
    testFiles: ["src/e2e/tests/restaurant-creation.spec.ts"],
    headless: false,
    reporter: "html",
  });
}

/**
 * Run all E2E tests
 */
export async function runAllTests(): Promise<TestResults> {
  return runTests({
    headless: true,
    workers: 1,
    reporter: "list",
  });
}

/**
 * Run smoke tests only (fast basic tests)
 */
export async function runSmokeTests(): Promise<TestResults> {
  return runTests({
    grep: "smoke",
    headless: true,
    timeout: 30000,
  });
}

/**
 * Debug a specific test
 */
export async function debugTest(
  testFile: string,
  testName?: string,
): Promise<void> {
  const args: string[] = ["npx", "playwright", "test", testFile];

  if (testName) {
    args.push(`--grep="${testName}"`);
  }

  args.push("--headed", "--workers=1", "--timeout=0");

  console.log(`🐛 Debugging: ${args.join(" ")}\n`);

  execSync(args.join(" "), {
    stdio: "inherit",
    cwd: process.cwd(),
  });
}

/**
 * Generate test report
 */
export function generateReport(results: TestResults): string {
  const report = `
========================================
🧪 E2E TEST REPORT
========================================

⏱️  Duration: ${(results.duration / 1000).toFixed(2)}s
✅ Passed: ${results.passed}
❌ Failed: ${results.failed}
⏭️  Skipped: ${results.skipped}
📊 Success Rate: ${(
    (results.passed / (results.passed + results.failed)) *
    100
  ).toFixed(1)}%

${results.success ? "✅ ALL TESTS PASSED" : "❌ SOME TESTS FAILED"}

========================================
  `;

  return report;
}

/**
 * Save test results to file
 */
export function saveResults(results: TestResults, filePath: string): void {
  const report = generateReport(results);

  fs.writeFileSync(filePath, report, "utf-8");
  console.log(`📄 Report saved to: ${filePath}`);
}

/**
 * Check if Playwright is installed
 */
export function isPlaywrightInstalled(): boolean {
  try {
    execSync("npx playwright --version", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/**
 * Install Playwright browsers
 */
export function installBrowsers(): void {
  console.log("🌐 Installing Playwright browsers...\n");
  execSync("npx playwright install chromium", { stdio: "inherit" });
}

// CLI interface
if (require.main === module) {
  const command = process.argv[2];

  switch (command) {
    case "install":
      installBrowsers();
      break;

    case "debug":
      const testFile =
        process.argv[3] || "src/e2e/tests/restaurant-creation.spec.ts";
      const testName = process.argv[4];
      debugTest(testFile, testName);
      break;

    case "smoke":
      runSmokeTests().then((results) => {
        console.log(generateReport(results));
        process.exit(results.success ? 0 : 1);
      });
      break;

    case "all":
    default:
      runAllTests().then((results) => {
        console.log(generateReport(results));
        saveResults(results, "test-results/e2e-report.txt");
        process.exit(results.success ? 0 : 1);
      });
  }
}
