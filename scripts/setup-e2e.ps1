# 🧪 E2E Test Setup Script

# Install Playwright browsers (if not already installed)
Write-Host "Installing Playwright browsers..."
npx playwright install chromium

# Verify installation
Write-Host "`nVerifying installation..."
npx playwright --version

Write-Host "`n✅ Setup complete! Run tests with:"
Write-Host "  npm run test:e2e"
