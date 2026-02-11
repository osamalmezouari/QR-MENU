# 🧪 FeastQR E2E Testing Framework

Complete end-to-end testing automation that goes through your website's UI, interacts with forms, and verifies data is correctly saved to the database.

## 🎯 What This Does

Unlike the seeding module (which directly inserts data into the database), this E2E framework:

1. ✅ **Opens a real browser** (Chrome/Firefox/Safari)
2. ✅ **Navigates to your website** like a real user
3. ✅ **Logs in with real credentials**
4. ✅ **Clicks buttons and fills forms** in the UI
5. ✅ **Submits data through the actual API endpoints**
6. ✅ **Verifies the data in the database** matches what was submitted
7. ✅ **Checks that the UI displays the data correctly**

## 📁 File Structure

```
src/e2e/
├── index.ts                      # Main exports
├── runner.ts                     # Test runner and CLI
├── global-setup.ts               # Setup before all tests
├── global-teardown.ts            # Cleanup after all tests
├── playwright.config.ts          # Playwright configuration
├── utils/
│   ├── ui-helpers.ts            # UI automation helpers
│   └── database-verification.ts # Database verification
├── fixtures/
│   └── test-data.ts             # Test data and fixtures
└── tests/
    ├── restaurant-creation.spec.ts      # Main creation tests
    ├── restaurant-management.spec.ts    # CRUD operations
    └── data-integrity.spec.ts           # Validation tests
```

## 🚀 Quick Start

### 1. Install Playwright

```bash
# Install Playwright and browsers
npm install -D @playwright/test
npx playwright install chromium

# Or use the test runner
npx tsx src/e2e/runner.ts install
```

### 2. Configure Test User

Create a `.env.test` file:

```env
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
TEST_BASE_URL=http://localhost:3000
```

### 3. Run Tests

```bash
# Run all tests
npm run test:e2e

# Or use the runner
npx tsx src/e2e/runner.ts all

# Run with UI visible (headed mode)
npx playwright test --headed

# Debug a specific test
npx tsx src/e2e/runner.ts debug src/e2e/tests/restaurant-creation.spec.ts

# Run smoke tests only
npx tsx src/e2e/runner.ts smoke
```

## 📋 Test Suites

### 🍽️ Restaurant Creation Tests (`restaurant-creation.spec.ts`)

Tests the complete flow from login to published restaurant:

- ✅ Login functionality
- ✅ Create restaurant basic info
- ✅ Verify in database
- ✅ Add categories
- ✅ Verify categories in database
- ✅ Add dishes with nutritional info
- ✅ Verify dishes in database
- ✅ Set business hours
- ✅ Complete restaurant structure verification
- ✅ Public menu view verification

### 📝 Restaurant Management Tests (`restaurant-management.spec.ts`)

Tests CRUD operations:

- ✅ Edit restaurant details
- ✅ Reorder categories
- ✅ Toggle dish visibility
- ✅ Edit dish details
- ✅ Publish/unpublish restaurant
- ✅ Delete categories with dishes
- ✅ Duplicate dishes

### 🔍 Data Integrity Tests (`data-integrity.spec.ts`)

Tests validation and data integrity:

- ✅ Missing required fields
- ✅ Too short field values
- ✅ Invalid price validation
- ✅ Data consistency after refresh
- ✅ Duplicate category names
- ✅ Special characters handling
- ✅ Nutritional info accuracy
- ✅ Rapid sequential operations
- ✅ Currency symbol validation
- ✅ Referential integrity

## 🛠️ UI Helpers

The framework provides comprehensive helpers for UI interactions:

### Authentication

```typescript
import { FeastQRHelpers } from "~/e2e";

const helpers = new FeastQRHelpers(page);

// Login
await helpers.auth.login({
  email: "test@example.com",
  password: "password",
});

// Logout
await helpers.auth.logout();
```

### Restaurant Creation

```typescript
// Navigate and create restaurant
await helpers.restaurant.navigateToCreatePage();

await helpers.restaurant.fillBasicInfo({
  name: "My Test Restaurant",
  city: "New York",
  address: "123 Main St",
  contactPhoneNumber: "+1 (555) 123-4567",
  currencySymbol: "$",
});

const slug = await helpers.restaurant.submitBasicInfo();
```

### Category Management

```typescript
// Add category
await helpers.category.addCategory({
  name: "Appetizers",
});

// Get all categories
const categories = await helpers.category.getCategories();
```

### Dish Management

```typescript
// Add dish
await helpers.dish.addDish({
  name: "Bruschetta",
  description: "Grilled bread with tomatoes",
  price: 1299, // cents
  categoryName: "Appetizers",
  ingredients: ["bread", "tomatoes", "basil"],
  calories: 320,
  protein: 8,
  fats: 12,
  carbohydrates: 45,
});
```

### Business Hours

```typescript
// Set business hours
await helpers.businessHours.navigateToBusinessHours();

await helpers.businessHours.setDayHours({
  dayOfWeek: 0, // Sunday
  openTime: "11:00",
  closeTime: "22:00",
  isClosed: false,
});

await helpers.businessHours.saveBusinessHours();
```

## 🗄️ Database Verification

After UI interactions, verify data in the database:

```typescript
import {
  verifyRestaurantExists,
  verifyCategoryExists,
  verifyDishExists,
  getRestaurantFullData,
} from "~/e2e";

// Verify restaurant
const restaurantCheck = await verifyRestaurantExists({
  name: "My Test Restaurant",
  address: "123 Main St",
  city: "New York",
  slug: "my-test-restaurant-new-york-123",
});

expect(restaurantCheck.exists).toBe(true);

// Get full restaurant data
const fullData = await getRestaurantFullData("restaurant-slug");
expect(fullData?.dishes).toHaveLength(5);
expect(fullData?.categories).toHaveLength(3);
```

## 🧪 Test Data Fixtures

Pre-built test data for different scenarios:

```typescript
import {
  italianRestaurantFixture,
  burgerRestaurantFixture,
  minimalRestaurantFixture,
  generateTestRestaurantData,
} from "~/e2e";

// Use sample data
const testData = italianRestaurantFixture;

// Or generate unique data (prevents conflicts)
const uniqueData = generateTestRestaurantData(italianRestaurantFixture);
```

### Available Fixtures

- **`italianRestaurantFixture`** - Complete Italian restaurant with 4 categories, 4 dishes, business hours
- **`burgerRestaurantFixture`** - Burger joint with 3 categories, 3 dishes
- **`minimalRestaurantFixture`** - Minimal setup for quick tests
- **`multilingualRestaurantFixture`** - Multi-language test data

## 📊 Test Reports

After running tests, view the report:

```bash
# Show HTML report
npx playwright show-report

# View JSON results
cat playwright-report/results.json

# View text report
cat test-results/e2e-report.txt
```

Reports include:

- ✅ Pass/fail status
- ⏱️ Duration
- 📸 Screenshots on failure
- 🎥 Video recordings on failure
- 📊 Test coverage

## 🔧 Configuration

### Playwright Configuration (`playwright.config.ts`)

Key settings:

```typescript
{
  testDir: './src/e2e/tests',
  fullyParallel: false, // Sequential for restaurant tests
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Single worker to prevent conflicts
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['json', { outputFile: 'playwright-report/results.json' }]
  ],
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
  }
}
```

### Environment Variables

| Variable             | Description        | Default               |
| -------------------- | ------------------ | --------------------- |
| `TEST_USER_EMAIL`    | Test user email    | test@example.com      |
| `TEST_USER_PASSWORD` | Test user password | -                     |
| `TEST_BASE_URL`      | Base URL for tests | http://localhost:3000 |
| `CI`                 | Running in CI mode | false                 |

## 🐛 Debugging Tests

### Debug Mode

```bash
# Run with UI visible and no timeout
npx playwright test --headed --timeout=0

# Debug specific test
npx playwright test restaurant-creation --grep "should create" --headed
```

### Screenshots & Videos

Tests automatically capture:

- 📸 Screenshots on failure
- 🎥 Video recordings on first retry
- 📊 Traces for debugging

View artifacts in:

- `test-results/screenshots/`
- `test-results/videos/`
- `playwright-report/`

### Use Playwright Inspector

```typescript
test("debug test", async ({ page }) => {
  await page.pause(); // Opens inspector
  // ... test code
});
```

## 🔄 CI/CD Integration

### GitHub Actions Example

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright
        run: npx playwright install chromium

      - name: Run E2E tests
        run: npx playwright test
        env:
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}

      - name: Upload report
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 📝 Writing Custom Tests

### Basic Test Structure

```typescript
import { test, expect } from "@playwright/test";
import { FeastQRHelpers } from "~/e2e";
import { testUser, generateTestRestaurantData } from "~/e2e";

test("my custom test", async ({ page }) => {
  const helpers = new FeastQRHelpers(page);
  const testData = generateTestRestaurantData(myFixture);

  // Login
  await helpers.auth.login(testUser);

  // Create restaurant
  const slug = await helpers.restaurant.createRestaurant(testData.restaurant);

  // Add category
  await helpers.category.addCategory(testData.categories[0]);

  // Verify
  await expect(
    page.locator(`text=${testData.categories[0].name}`),
  ).toBeVisible();
});
```

### Database Verification in Tests

```typescript
import { verifyRestaurantExists } from "~/e2e";

// After UI action
const result = await verifyRestaurantExists({
  name: testData.restaurant.name,
  address: testData.restaurant.address,
  city: testData.restaurant.city,
});

expect(result.exists).toBe(true);
expect(result.restaurant?.city).toBe(testData.restaurant.city);
```

## ⚠️ Important Notes

1. **Sequential Execution**: Restaurant tests run sequentially (not parallel) to prevent conflicts
2. **Test User Required**: You need a real user account for testing
3. **Database State**: Tests clean up after themselves but may leave data if interrupted
4. **Local Development**: Tests start the dev server automatically
5. **Timeout**: Tests have 10s action timeout and 30s navigation timeout

## 🆘 Troubleshooting

### Tests failing to start

```bash
# Check if Playwright is installed
npx playwright --version

# Install browsers
npx playwright install chromium
```

### Login failing

- Verify test user exists in database
- Check credentials in environment variables
- Ensure user has proper permissions

### Database verification failing

- Check database connection
- Verify Prisma schema is up to date
- Run `npx prisma generate`

### Element not found

- Use `data-testid` attributes in your components
- Add waits for dynamic content
- Check selectors match your UI

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Selectors Guide](https://playwright.dev/docs/selectors)
- [Assertions](https://playwright.dev/docs/test-assertions)

## 🎉 Summary

This E2E framework provides:

- ✅ **Real browser automation** - Tests actually use your UI
- ✅ **Complete flow testing** - From login to published restaurant
- ✅ **Database verification** - Confirms data is correctly saved
- ✅ **Multiple test suites** - Creation, management, and integrity
- ✅ **Rich helpers** - Simplifies UI interactions
- ✅ **Test fixtures** - Pre-built test data
- ✅ **Reporting** - HTML, JSON, and text reports
- ✅ **CI/CD ready** - Easy integration with pipelines

Run `npx playwright test` to start testing! 🚀
