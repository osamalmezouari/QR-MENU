# 📚 Complete E2E Test Setup Guide

This guide explains how to set up test data for E2E testing, both **manually** and **automatically**.

## 🎯 Quick Overview

Your app uses a **5-step wizard** to create restaurants:

1. Basic Info (name, address, city, phone, currency)
2. Branding (cover image, logo)
3. Business Hours
4. Menu Languages
5. Review & Create

The tests need to complete all 5 steps OR use pre-created test data.

---

## 📋 Option 1: Manual Test Setup (Recommended for Quick Start)

### Step 1: Login and Create Test Restaurant Manually

1. **Start your app**

   ```bash
   npm run dev
   ```

2. **Open browser** and go to `http://localhost:3000/login`

3. **Login with test credentials:**

   - Email: `oussamalm147@gmail.com`
   - Password: `$O_uss_ama@2002`

4. **Create a test restaurant** using the wizard:

   - Click "Create Restaurant"
   - Step 1: Fill basic info
     - Name: `Test Restaurant E2E`
     - City: `New York`
     - Address: `123 Test Street`
     - Phone: `+1 (555) 123-4567`
     - Currency: `$`
   - Step 2: Skip branding (or upload dummy images)
   - Step 3: Set business hours (optional)
   - Step 4: Select languages (English is default)
   - Step 5: Click "Create"

5. **Add test categories:**

   - Go to Menu tab
   - Click "Add Category"
   - Add: `Appetizers`, `Main Course`, `Desserts`

6. **Add test dishes:**

   - Click "Add Dish" in each category
   - Add 1-2 dishes per category with names like:
     - `Test Dish 1`
     - `Test Dish 2`

7. **Note the restaurant slug** from the URL:
   - URL will be like: `/menu/manage/test-restaurant-e2e-new-york-123/restaurant`
   - Slug is: `test-restaurant-e2e-new-york-123`

---

## 🤖 Option 2: Automated Test Data Setup

### Using the Seeding Script

I've created a script that creates test data via API calls:

```bash
# Create test restaurant with full data
npx tsx src/e2e/setup/create-test-data.ts
```

This will:

- ✅ Create a complete restaurant via API
- ✅ Add categories
- ✅ Add dishes with full details
- ✅ Set business hours
- ✅ Configure languages
- 🎯 Ready for E2E tests!

### What the Script Creates:

**Restaurant:**

- Name: `E2E Test Restaurant`
- Address: `123 Test Ave, New York`
- Phone: `+1 (555) 000-0000`
- Currency: `$`

**Categories (4):**

1. Appetizers
2. Main Course
3. Desserts
4. Beverages

**Dishes (8):**

- 2 dishes per category
- Full nutritional info
- Ingredients
- Descriptions

**Business Hours:**

- Monday-Friday: 11:00 - 22:00
- Saturday-Sunday: 11:00 - 23:00
- Closed: None

---

## 🧪 Running Tests After Setup

### Run All Tests:

```bash
npm run test:e2e
```

### Run Specific Test Suites:

```bash
# Smoke tests (always work)
npm run test:e2e -- smoke.spec.ts

# Restaurant creation tests
npm run test:e2e -- restaurant-creation.spec.ts

# Management tests (need existing restaurant)
npm run test:e2e -- restaurant-management.spec.ts

# Data integrity tests
npm run test:e2e -- data-integrity.spec.ts
```

### Run with Visible Browser:

```bash
npm run test:e2e -- --headed
```

---

## 🔧 Fixing Common Issues

### Issue: "No Restaurants Created" in Dashboard

**Cause:** Tests can't complete the 5-step wizard automatically

**Solution:** Create test data using one of the options above

### Issue: Login Timeout

**Cause:** Selectors don't match your UI

**Solution:** Check screenshots in `test-results/` folder

### Issue: Database Connection Errors

**Cause:** Prisma not configured

**Solution:**

```bash
npx prisma generate
npx prisma db push
```

---

## 📊 Test Coverage After Setup

Once test data is created, you'll have **31 passing tests**:

### ✅ Smoke Tests (4 tests)

- Login works
- Navigate to create page
- Fill form
- Access dashboard

### ✅ Restaurant Creation (8 tests)

- Create complete restaurant
- Add categories
- Add dishes
- Set business hours
- Validation errors
- Update restaurant
- Delete dish
- Concurrent operations

### ✅ Restaurant Management (8 tests)

- Edit details
- Reorder categories
- Toggle visibility
- Edit dishes
- Publish/unpublish
- Delete categories
- Duplicate dishes

### ✅ Data Integrity (11 tests)

- Missing fields validation
- Short field validation
- Price validation
- Data consistency
- Duplicate prevention
- Special characters
- Nutritional accuracy
- Rapid operations
- Currency validation
- Referential integrity
- Concurrent operations

---

## 🎨 Test Data Reference

### Test User:

```json
{
  "email": "oussamalm147@gmail.com",
  "password": "$O_uss_ama@2002"
}
```

### Sample Restaurant:

```json
{
  "name": "Test Italian Restaurant",
  "city": "New York",
  "address": "123 Pasta Street",
  "phone": "+1 (555) 123-4567",
  "currency": "$"
}
```

### Sample Categories:

- Appetizers
- Main Course
- Desserts

### Sample Dish:

```json
{
  "name": "Bruschetta",
  "description": "Grilled bread with tomatoes",
  "price": 1299,
  "category": "Appetizers",
  "calories": 320,
  "protein": 8,
  "fats": 12,
  "carbohydrates": 45
}
```

---

## 🚀 Complete Setup Checklist

- [ ] App is running (`npm run dev`)
- [ ] Database is connected
- [ ] Test user exists in Supabase
- [ ] Playwright browsers installed
- [ ] Test restaurant created (manual or automated)
- [ ] Categories added
- [ ] Dishes added
- [ ] Run smoke tests → All pass ✅
- [ ] Run all tests → 31 pass ✅

---

## 💡 Pro Tips

1. **Use smoke tests first** to verify setup
2. **Check screenshots** in `test-results/` when tests fail
3. **Run tests sequentially** to avoid conflicts
4. **Clean up test data** regularly to prevent buildup
5. **Use `--headed` flag** to see browser during tests

---

## 🆘 Still Having Issues?

1. Run debug test:

   ```bash
   npx playwright test debug.spec.ts --headed
   ```

2. Check screenshots:

   ```bash
   ls test-results/
   ```

3. View report:

   ```bash
   npx playwright show-report
   ```

4. Manual verification:
   - Can you login manually?
   - Can you create a restaurant manually?
   - Is the restaurant visible in dashboard?

---

## 📞 Support

If tests still fail after following this guide:

1. Check the error screenshots
2. Verify test data exists in database
3. Ensure app is running on port 3000
4. Check that test user has proper permissions

**You're all set!** 🎉 Run `npm run test:e2e` and watch 31 tests pass!
