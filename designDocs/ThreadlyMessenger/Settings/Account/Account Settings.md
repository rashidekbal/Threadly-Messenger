↑ Parent: [[Settings]] · Related: [[Features list]]

# Account Settings

Account identity, security verification, linked multi-device access, and lifecycle controls in Threadly Messenger.

## Sub-Settings Nodes
- [[Two-Step Verification (2FA PIN)]]
- [[Linked Devices]]

## Identity & Account Controls
- **Security Notifications**: Toggle alert when a contact's E2EE identity key or security code changes (`Flow 23` / `[[E2EE Security Verification]]`).
- **Passkeys**: Biometric passkey authentication registered on device for passwordless re-authentication.
- **Email Address**: Verified email used for passwordless OTP login and registration (`Flow 01`, `Flow 02`).
- **Change @User ID**: Update public `@handle` while preserving the immutable internal account `UUID`.
- **Request Account Info**: Export profile metadata, connection graph summary, and settings snapshot.
- **Delete My Account**: Permanent danger-zone flow to erase cloud account data, clear sessions, and release `@userid`.
