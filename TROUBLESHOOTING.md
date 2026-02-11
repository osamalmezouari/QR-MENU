# 🛠️ E2E Test Troubleshooting Guide

## Common Issues & Solutions

### ❌ Issue 1: "should login successfully" test failed

**Possible causes:**

1. User doesn't exist in database
2. Wrong password
3. App not running
4. UI selectors don't match

**Solution:**

```bash
# 1. First run the debug test to diagnose
npx playwright test debug.spec.ts --headed

# 2. Check screenshots in test-results/ folder
# These show exactly what Playwright sees
```

**To fix:**

- Make sure user `oussamalm147@gmail.com` exists in Supabase
- Verify the password is correct: `$O_uss_ama@2002`
- Check that your app is running: `npm run dev`
- Look at the screenshots to see if login form is detected

---

### ❌ Issue 2: "should reject restaurant with missing required fields" failed

**Cause:** The form validation might be working differently than expected.

**Solution:**

```bash
# Run with visible browser to see what's happening
npx playwright test data-integrity --headed --grep "should reject restaurant"
```

---

### ❌ Issue 3: Database connection errors

**Cause:** Prisma can't connect to database during tests.

**Solution:**

```bash
# Make sure DATABASE_URL is set in .env
# Test connection:
npx prisma db pull

# Or check connection:
npx prisma studio
```

---

## 🔍 Debug Steps

### Step 1: Check Database

```bash
# Verify user exists
npx prisma studio
# Go to profiles table and check for: oussamalm147@gmail.com
```

### Step 2: Run Debug Test

```bash
# This will show you exactly what's happening
npx playwright test debug.spec.ts --headed
```

### Step 3: Check Screenshots

After tests fail, check:

- `test-results/debug-*.png` - Shows what Playwright saw
- `playwright-report/` - HTML report with traces

### Step 4: Run Single Test with UI

```bash
# Run one test with visible browser
npx playwright test restaurant-creation --headed --grep "should login"
```

---

## 🎯 Quick Fixes

### Fix 1: Create Test User in Supabase

If the user doesn't exist, create it:

1. Go to Supabase Dashboard
2. Authentication → Users
3. Click "Add user"
4. Email: `oussamalm147@gmail.com`
5. Password: `$O_uss_ama@2002`
6. Save

### Fix 2: Update UI Selectors (if needed)

If the login page has different selectors, update `src/e2e/utils/ui-helpers.ts`:

```typescript
async login(credentials: LoginCredentials): Promise<void> {
  await this.page.goto("/login");

  // Update these selectors to match your actual UI
  await this.page.fill('input[name="email"]', credentials.email);
  await this.page.fill('input[name="password"]', credentials.password);
  await this.page.click('button[type="submit"]');

  await this.page.waitForURL("/dashboard", { timeout: 10000 });
}
```

### Fix 3: Check if App is Running

```bash
# Terminal 1 - Start app
npm run dev

# Terminal 2 - Run tests (in another window)
npm run test:e2e
```

---

## 📸 Viewing Failed Test Screenshots

```bash
# After tests fail, view screenshots:
ls test-results/

# Or open the HTML report:
npx playwright show-report
```

---

## 🚨 Most Common Fix

**Make sure:**

1. ✅ App is running (`npm run dev`)
2. ✅ Database is accessible
3. ✅ Test user exists in Supabase
4. ✅ User email/password are exactly: `oussamalm147@gmail.com` / `$O_uss_ama@2002`

---

## 🧪 Testing the Login Manually

Try logging in yourself:

1. Open http://localhost:3000/login
2. Use: `oussamalm147@gmail.com` / `$O_uss_ama@2002`
3. If it works manually, the tests should work too

If manual login fails, the user doesn't exist or password is wrong!

---

## 💡 Need More Help?

Run the debug test to get detailed diagnostics:

```bash
npx playwright test debug.spec.ts --headed
```

This will:

- ✅ Check if user exists in database
- ✅ Check if app is running
- ✅ Test login form detection
- ✅ Attempt actual login
- 📸 Save screenshots at each step
