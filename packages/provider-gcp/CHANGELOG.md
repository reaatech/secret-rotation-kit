# @reaatech/secret-rotation-provider-gcp

## 2.0.0

### Major Changes

- [#62](https://github.com/reaatech/secret-rotation-kit/pull/62) [`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361) Thanks [@reaatech](https://github.com/reaatech)! - Modernize the rotation toolchain and OIDC release workflow. Require authentication for non-loopback sidecar binds, protect event streams with constant-time bearer checks, validate Host and Origin headers, throttle requests, and bound and close SSE connections.

### Patch Changes

- Updated dependencies [[`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361)]:
  - @reaatech/secret-rotation-types@1.0.0

## 1.0.0

### Major Changes

- [`131e366`](https://github.com/reaatech/secret-rotation-kit/commit/131e3660be04faf39794ab0cc1fcda141991ad57) Thanks [@reaatech](https://github.com/reaatech)! - - **@reaatech/secret-rotation-provider-gcp** (major): Bumps peer/dev dependency on @google-cloud/secret-manager from ^5.0.0 to ^6.1.2, a major-version SDK jump that is likely to require consumer updates and constitutes a breaking change for downstream users.
