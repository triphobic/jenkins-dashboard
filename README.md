# QCard Jenkins Test Suite

Automated testing infrastructure for QCard. Jenkins controller runs in Dokploy, test execution happens on your dev machine via Tailscale.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Dokploy Server                                             │
│  ┌─────────────────────┐                                    │
│  │  Jenkins Controller │◄──── Webhook from deploy           │
│  │  (Dashboard/UI)     │                                    │
│  └──────────┬──────────┘                                    │
└─────────────┼───────────────────────────────────────────────┘
              │ Tailscale
              ▼
┌─────────────────────────────────────────────────────────────┐
│  Your Dev Machine (Jenkins Agent)                           │
│  ┌─────────────────────┐    ┌────────────────────────┐     │
│  │  Jenkins Agent      │───►│  Playwright Tests      │     │
│  │  (JNLP)             │    │  against QA env        │     │
│  └─────────────────────┘    └────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Setup Instructions

### 1. Deploy Jenkins to Dokploy

1. In Dokploy, create a new service using Docker Compose
2. Use the `docker-compose.yml` in this directory
3. Set up a domain/subdomain for Jenkins (e.g., `jenkins.yourdomain.com`)
4. Ensure ports 8080 and 50000 are accessible via Tailscale

### 2. Initial Jenkins Setup

1. Access Jenkins at `http://your-dokploy-tailscale-ip:8080`
2. Get the initial admin password:
   ```bash
   docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
   ```
3. Install suggested plugins, plus:
   - **Generic Webhook Trigger** (for deployment webhooks)
   - **HTML Publisher** (for test reports)
   - **Pipeline** (should be installed by default)

### 3. Set Up Jenkins Agent on Dev Machine

1. Copy the `agent/` folder to your dev machine
2. Run the setup script:
   ```bash
   chmod +x agent/setup-agent.sh
   ./agent/setup-agent.sh
   ```
3. In Jenkins, go to **Manage Jenkins > Nodes > New Node**
4. Create node with:
   - **Name:** `dev-machine`
   - **Labels:** `macos playwright`
   - **Remote root directory:** `/Users/YOUR_USER/jenkins-agent/workspace`
   - **Launch method:** Launch agent by connecting it to the controller
5. After creating, click on the agent to get the secret
6. Edit `agent/run-agent.sh` with your secret and Jenkins URL
7. Run the agent:
   ```bash
   ./agent/run-agent.sh
   ```

### 4. Create the Pipeline Job

1. In Jenkins, create a new **Pipeline** job named `qcard-tests`
2. Under **Pipeline**, select "Pipeline script from SCM"
3. Point to this repository and the `Jenkinsfile`
4. Or paste the Jenkinsfile content directly

### 5. Configure Webhook from Dokploy

In your Dokploy deployment settings, add a webhook to trigger Jenkins:

```
POST http://your-jenkins-url/generic-webhook-trigger/invoke?token=qcard-deploy-trigger

Body:
{
  "status": "success",
  "environment": "qa",
  "service": "qcard-web"
}
```

## Test Suite Structure

```
tests/
├── playwright.config.ts    # Playwright configuration
├── package.json            # Dependencies
├── .env.example            # Environment variables template
└── tests/
    ├── api/                # API endpoint tests
    │   ├── health.api.spec.ts
    │   ├── auth.api.spec.ts
    │   ├── payment.api.spec.ts
    │   ├── studio.api.spec.ts
    │   ├── talent.api.spec.ts
    │   ├── user.api.spec.ts
    │   ├── admin.api.spec.ts
    │   └── casting.api.spec.ts
    ├── e2e/                # Frontend E2E tests
    │   ├── homepage.e2e.spec.ts
    │   └── auth-pages.e2e.spec.ts
    └── utils/              # Shared utilities
        └── api-client.ts
```

## Running Tests Locally

```bash
cd tests

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Copy and edit environment file
cp .env.example .env

# Run all tests
npm test

# Run only API tests
npm run test:api

# Run only E2E tests
npm run test:e2e

# Run health checks only
npm run test:health

# View report
npm run report
```

## Environment Variables

Create a `.env` file in the `tests/` directory:

```env
FRONTEND_URL=https://qa.qcard.app
API_BASE_URL=https://api-qa.qcard.app
```

## Test Reports

After each test run, Jenkins will:
1. Archive the HTML report as a build artifact
2. Publish the report viewable directly in Jenkins
3. Show JUnit test results in the build summary

Access reports at: `http://your-jenkins-url/job/qcard-tests/Playwright_Test_Report/`

## Adding New Tests

### API Tests

Create a new file in `tests/tests/api/` with the naming pattern `*.api.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

test.describe('My Service Tests', () => {
  test('endpoint returns expected response', async ({ request }) => {
    const response = await request.get(`${services.myService}/endpoint`);
    expect(response.status()).toBe(200);
  });
});
```

### E2E Tests

Create a new file in `tests/tests/e2e/` with the naming pattern `*.e2e.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('My Page Tests', () => {
  test('page loads correctly', async ({ page }) => {
    await page.goto('/my-page');
    await expect(page.locator('h1')).toBeVisible();
  });
});
```

## Troubleshooting

### Agent not connecting
- Ensure Tailscale is running on both machines
- Check that port 50000 is accessible
- Verify the agent secret is correct

### Tests timing out
- Increase timeout in `playwright.config.ts`
- Check that QA environment is accessible from dev machine

### Browser issues
- Run `npx playwright install` to ensure browsers are installed
- Check that you have sufficient disk space

## Auto-start Agent (Optional)

To run the Jenkins agent on system startup:

```bash
# Edit the plist with your values
nano ~/jenkins-agent/com.jenkins.agent.plist

# Copy to LaunchAgents
cp ~/jenkins-agent/com.jenkins.agent.plist ~/Library/LaunchAgents/

# Load the agent
launchctl load ~/Library/LaunchAgents/com.jenkins.agent.plist

# Check status
launchctl list | grep jenkins
```
