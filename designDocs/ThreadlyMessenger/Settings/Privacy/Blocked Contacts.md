↑ Parent: [[Privacy Settings]] · Related: [[Story Reply Privacy]], [[Group Add & Approval Privacy]], [[Message Privacy]]

# Blocked Contacts

Cross-app user blocking and unblocking across Settings, Conversation Chat screens, and Chat History (`Flow 22`, `Flow 24`).

## Entry Points
1. **Privacy Settings (`Blocked Users` List)**:
   - Displays all blocked users with `@userid`, handle badge, and block date.
   - Tapping `Unblock` opens a confirmation dialog to restore messaging, calling, and story visibility.
2. **In-Chat Block Dialog & Unblock Bar**:
   - Overflow menu in a conversation opens a `Block User` confirmation sheet explaining that messages, calls, and story interactions are stopped.
   - While blocked, the chat composer is replaced by an inline `You blocked this user` banner with a one-tap `Unblock` action bar.
3. **Chat History Screen**:
   - Long-press or row action allows quick `Block` without opening the full thread.
   - Shows a muted `Blocked` badge on the history card and supports a quick `Unblock` action sheet.

## Enforcement Scope
- Stops incoming direct messages (`[[Message Privacy]]`), audio/video calls, story replies (`[[Story Reply Privacy]]`), and group invitations (`[[Group Add & Approval Privacy]]`).
