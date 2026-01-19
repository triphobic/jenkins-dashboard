pipeline {
    agent {
        label 'macos'  // Run on the dev machine agent
    }

    environment {
        // QA Environment URLs - update these
        FRONTEND_URL = 'https://qa.qcard.app'
        API_BASE_URL = 'https://api-qa.qcard.app'

        // Node version
        NODE_VERSION = '20'
    }

    triggers {
        // Webhook trigger - Dokploy will call this
        genericTrigger(
            genericVariables: [
                [key: 'deployment_status', value: '$.status'],
                [key: 'environment', value: '$.environment'],
                [key: 'service', value: '$.service']
            ],
            causeString: 'Triggered by deployment: $service to $environment',
            token: 'qcard-deploy-trigger',
            printContributedVariables: true,
            printPostContent: true,
            silentResponse: false,
            regexpFilterText: '$environment',
            regexpFilterExpression: 'qa|staging'
        )
    }

    options {
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
        timestamps()
    }

    stages {
        stage('Setup') {
            steps {
                echo "Setting up test environment..."
                dir('tests') {
                    sh '''
                        # Use Node.js
                        export PATH="/opt/homebrew/bin:$PATH"

                        # Install dependencies
                        npm ci

                        # Install Playwright browsers
                        npx playwright install chromium
                    '''
                }
            }
        }

        stage('Wait for Services') {
            steps {
                echo "Waiting for services to be ready..."
                sh '''
                    # Wait for frontend
                    for i in {1..30}; do
                        if curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL" | grep -q "200"; then
                            echo "Frontend is ready"
                            break
                        fi
                        echo "Waiting for frontend... ($i/30)"
                        sleep 10
                    done

                    # Wait for API
                    for i in {1..30}; do
                        if curl -s -o /dev/null -w "%{http_code}" "$API_BASE_URL/health" | grep -q "200"; then
                            echo "API is ready"
                            break
                        fi
                        echo "Waiting for API... ($i/30)"
                        sleep 10
                    done
                '''
            }
        }

        stage('Health Checks') {
            steps {
                echo "Running health checks..."
                dir('tests') {
                    sh '''
                        export PATH="/opt/homebrew/bin:$PATH"
                        npx playwright test tests/api/health.api.spec.ts --reporter=list
                    '''
                }
            }
        }

        stage('API Tests') {
            steps {
                echo "Running API tests..."
                dir('tests') {
                    sh '''
                        export PATH="/opt/homebrew/bin:$PATH"
                        npx playwright test tests/api/ --reporter=list,html,junit
                    '''
                }
            }
            post {
                always {
                    junit 'tests/test-results/junit.xml'
                }
            }
        }

        stage('E2E Tests') {
            steps {
                echo "Running E2E tests..."
                dir('tests') {
                    sh '''
                        export PATH="/opt/homebrew/bin:$PATH"
                        npx playwright test tests/e2e/ --project=chromium --reporter=list,html,junit
                    '''
                }
            }
            post {
                always {
                    junit 'tests/test-results/junit.xml'
                }
            }
        }
    }

    post {
        always {
            echo "Archiving test results..."

            // Archive HTML report
            archiveArtifacts artifacts: 'tests/playwright-report/**/*', allowEmptyArchive: true

            // Publish HTML report
            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'tests/playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Test Report'
            ])
        }

        success {
            echo "All tests passed!"

            // Optional: Send notification
            // slackSend(color: 'good', message: "QCard QA Tests Passed: ${env.BUILD_URL}")
        }

        failure {
            echo "Tests failed!"

            // Archive failure screenshots
            archiveArtifacts artifacts: 'tests/test-results/**/*.png', allowEmptyArchive: true

            // Optional: Send notification
            // slackSend(color: 'danger', message: "QCard QA Tests Failed: ${env.BUILD_URL}")
        }

        unstable {
            echo "Tests are unstable (some failures)"
        }
    }
}
