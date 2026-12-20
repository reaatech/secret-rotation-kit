# @reaatech/secret-rotation-provider-vault

## 1.0.0

### Major Changes

- [#62](https://github.com/reaatech/secret-rotation-kit/pull/62) [`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361) Thanks [@reaatech](https://github.com/reaatech)! - Modernize the rotation toolchain and OIDC release workflow. Require authentication for non-loopback sidecar binds, protect event streams with constant-time bearer checks, validate Host and Origin headers, throttle requests, and bound and close SSE connections.

- [#65](https://github.com/reaatech/secret-rotation-kit/pull/65) [`fef7d18`](https://github.com/reaatech/secret-rotation-kit/commit/fef7d18b237d6366eb4586d9e6ffbfeb59bcdb98) Thanks [@reaatech](https://github.com/reaatech)! - Update node-vault to 0.13 and remove the vulnerable uuid dependency from the runtime image.

### Patch Changes

- Updated dependencies [[`7f43e7e`](https://github.com/reaatech/secret-rotation-kit/commit/7f43e7ecdcc6812c09e739ffe2ae5ae6c36de361)]:
  - @reaatech/secret-rotation-types@1.0.0
