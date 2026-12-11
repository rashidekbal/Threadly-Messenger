↑ Parent: [[Privacy Settings]] · Root: [[Settings]]

# Message Privacy

Inbound messaging filter controlling who can start a direct conversation or send message requests (`Flow 06`).

## Who Can Message Me
- **Only Connections**: Only verified mutual connections can send direct messages; strangers must connect first or are blocked from initiating DMs.
- **Anyone**: Allow direct message requests from non-connections and Discover users.

## Filtering & Safety Controls
- **Filter Non-Connection Requests**: Route first-time messages from non-connections into an isolated Message Requests queue before showing them in Inbox (`Flow 07`).
- **Mute Unverified Links**: Automatically suppress clickable link previews from unknown or unverified senders.
- **Block & Report Integration**: Direct entry into [[Blocked Contacts]] for unwanted message requests.
