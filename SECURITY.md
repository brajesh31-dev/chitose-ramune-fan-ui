# Security policy

## Supported versions

The current maintained release line is 0.1.x. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/chitose-ramune-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Original-code candidate integrity

Preserve historical v0.1.0 artifacts. Festival Photo Story's CSS references the existing photo atlas and remains held source-only; strict verified v0.1.1 excludes artwork, HTML, placeholders and examples. Review exact original JS/CSS/declaration paths, code docs/license and installed browser response provenance before any future authorized artifact release. Existing stage/publisher scripts are historical and do not authorize the new candidate. Actual npm staging, registry polling/submission and publication are deferred. Do not include real student photos, private school data, health/dietary records or credentials in tests.
