# Remote validation

The local agent sandbox may not have npm registry egress or Docker. V5 therefore includes GitHub Actions workflows that execute the real dependency installation, build, database/services integration, Playwright, accessibility, Docker and Lighthouse checks on GitHub-hosted runners.

Failures are intentionally not hidden: a failed gate fails the workflow.