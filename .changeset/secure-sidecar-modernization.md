---
'@reaatech/secret-rotation-core': major
'@reaatech/secret-rotation-observability': major
'@reaatech/secret-rotation-provider-aws': major
'@reaatech/secret-rotation-provider-gcp': major
'@reaatech/secret-rotation-provider-vault': major
'@reaatech/secret-rotation-provider-vercel': major
'@reaatech/secret-rotation-sidecar': major
'@reaatech/secret-rotation-types': major
---

Modernize the rotation toolchain and OIDC release workflow. Require authentication for non-loopback sidecar binds, protect event streams with constant-time bearer checks, validate Host and Origin headers, throttle requests, and bound and close SSE connections.
