# @reaatech/secret-rotation-core

## 1.0.0

### Major Changes

- [#62](https://github.com/reaatech/secret-rotation-kit/pull/62) [`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361) Thanks [@reaatech](https://github.com/reaatech)! - Modernize the rotation toolchain and OIDC release workflow. Require authentication for non-loopback sidecar binds, protect event streams with constant-time bearer checks, validate Host and Origin headers, throttle requests, and bound and close SSE connections.

### Patch Changes

- Updated dependencies [[`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361)]:
  - @reaatech/secret-rotation-observability@1.0.0
  - @reaatech/secret-rotation-types@1.0.0
