# Changelog

All notable changes to this project are documented here. The
format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
for the npm manifest version. Desktop builds are versioned and
shipped separately; see the note below.

## [Unreleased]

### Added

- Community health files: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`,
  `SECURITY.md`, and issue/PR templates.
- Explicit desktop pre-release notice in `README.md`: no public
  desktop build is published yet.

### Fixed

- `README.md` badges: the pre-1.0 status badge now links to the
  releases page instead of `package.json`, and the PRs-welcome
  badge points at `CONTRIBUTING.md`.

## Desktop release status

Desktop releases (`desktop-v*`) are currently all **Draft**: no
public desktop build is downloadable yet. Until the first
verified release is published, treat every desktop artifact as
pre-release. Publishing policy (checksums, OS notes, verified
green `main`) is decided in
[#74](https://github.com/Capsize-Games/spikeforge-dashboard/issues/74).
