# Threadly Messenger — Complete Feature List

> Consolidated product & UI feature specification extracted from `Flows 01–24` and `C1–C2` (`designDocs/webMockup`).  
> Hubs: [[Settings]] | [[Customization]]  
> Key Sub-Settings: [[Account Settings]] · [[Privacy Settings]] · [[Discover Privacy]] · [[Group Add & Approval Privacy]] · [[Story Reply Privacy]] · [[Blocked Contacts]] · [[Calls & Audio Settings]]

---

## 1. Authentication, Onboarding & Identity
1. **Passwordless Email + OTP Authentication** *(Flows 03–04)*:
   - Sign in and register using **Email address only** (no passwords anywhere in email login/signup) → triggers a **6-digit Email OTP** verification screen with resend countdown and inline validation error states.
2. **Third-Party OAuth Login & Sign-Up** *(Flows 03–04)*:
   - **Continue with Google** and **Continue with Facebook** positioned below the primary Email OTP flow on both Login and Registration screens.
3. **Unique Public `@userid` + Internal `UUID`** *(Flow 04)*:
   - Step 3 onboarding sets the user's unique `@userid` as the main public identifier (with live availability check and taken-username error state), backed internally by an immutable `UUID`.
4. **QR Identity Pass & Device Verification** *(Flows 20, 23)*:
   - Shareable **My Profile & QR** card (`Copy ID`, `Share QR`) for instant connection scanning.
   - **Two-Step Verification (2FA 6-digit PIN)** on new logins with recovery email link.
   - **Linked Devices** multi-session management (up to desktop/web/tablet sessions + *Log out all devices*).

---

## 2. Core 1:1 & Group Messaging
1. **Inbox & Conversation History Cards** *(Flows 01, 05, 14, C1)*:
   - Conversation cards covering all delivery/media/utility states: Sending, Sent, Delivered, Read (Seen), Photo, Video, Voice, PDF, Thread pill, Missed/Received/Failed states, Pinned chats, Drafts, Swipe actions, Search mode, and Empty state.
2. **1:1 Chat Thread & Rich Message Bubbles** *(Flows 02, 06, C1–C2)*:
   - Incoming & outgoing text bubbles, media/voice/file attachments, inline reply context bar, multi-reactions bar (`ThumbsUp`, `Heart`, `Flame`), and failed-send retry states.
3. **Message Selection, Edit, Delete & Message Info** *(Flow 16, C2)*:
   - Long-press selection top bar + quick reaction tray + context action menu (**Reply**, **Forward**, **Copy text**, **Edit message**, **Message info**, **Delete**).
   - **Edit Message**: Docked *Edit message* banner above composer + *Edited* badge on outgoing and incoming cards.
   - **Delete Options**: Confirmation dialog for **Delete for everyone** vs **Delete for me** with distinct tombstone cards.
   - **Message Info**: Detailed timestamps for **Sent**, **Delivered**, **Read (Seen)**, and last **Edited** time.
4. **In-Chat Search & Pinned Messages** *(Flow 23)*:
   - Top keyword search bar (`N of M` match counter, next/prev chevrons, highlighted keyword spans, and calendar date jump).
   - Top **Pinned Message Banner** (`1 of N`) inside active threads.
5. **Group Chats & Admin Controls** *(Flow 19)*:
   - Multi-select **New Group** member picker with horizontal selected avatar chip strip.
   - **Group Setup**: Group icon, Group Name, Description, *Disappearing Messages*, and *Approve New Members* toggles.
   - **Group Thread**: Sender-colored display names, system event pills, and inline `@mention` autocomplete tray above composer.
   - **Group Info & Admin**: Admin badges, Invite via Link / QR, Member approval controls, quick Audio/Video/Search/Mute actions, and Exit Group.
6. **Message Forwarding & External Android Share Intents** *(Flow 15)*:
   - Multi-select messages in chat → unified **Forward / Share to Threadly** recipient picker with **Add New Connection by `@User ID` & Send** inline option.
   - External app share (`ACTION_SEND` text/links & `ACTION_SEND_MULTIPLE` media) using the same unified picker.
   - Distinct *Forwarded* and *Forwarded many times* bubble indicators.

---

## 3. Attachments, Interactive Tools & Ephemeral Media
1. **In-Chat Attachment Open Dialog** *(Flow 18, C2)*:
   - Elevated attachment bottom sheet over dimmed thread with **Quick Recent Media** strip (selectable thumbnails + Camera capture tile) and a **4 × 2 vector category grid**: `Gallery`, `Camera`, `Document`, `Audio`, `Location`, `Contact`, `Poll`, `Schedule`.
2. **Attachment Follow-Through Flows** *(Flow 21)*:
   - **Multi-Photo Editor**: Crop/Draw/Text tools, `HD` quality toggle, `1x` view-once toggle, filmstrip switcher, and caption composer.
   - **Interactive Polls**: Create Poll sheet (up to 12 options, *Allow multiple answers* toggle) and Live Poll chat bubbles with percentage progress bars & vote breakdown.
   - **Location & Live Location**: Vector map picker with *Current GPS Location* and *Share Live Location (15m / 1h / 8h)* live map card bubbles.
   - **Full-Screen Media Lightbox**: Zoom viewer with Reply, Forward, Star, React, and Download controls.
3. **View-Once Media & Listen-Once Audio / Voice Recording** *(Flow 12)*:
   - In-app Voice Recorder with `1x` ephemeral toggle; Pre-Send Media `1x` toggle; Unopened / Opened ephemeral bubbles; protected 1x photo viewer & listen-once audio playback player.
4. **Disappearing Messages** *(Flow 23)*:
   - Per-chat auto-delete timer (`24 Hours`, `7 Days`, `90 Days`, `Off`).

---

## 4. Audio & Video Calling Stack
1. **1:1 Audio & Video Calls** *(Flow 17)*:
   - Incoming E2EE Call screen with pulsing halo rings, quick replies (*Message*, *Silence*, *Answer Video*), Accept & Decline controls.
   - Active **1:1 Audio Call**: Active speaker indigo halo, voice equalizer chip (`HD Opus • 48 kHz`), Bluetooth route strip, and 5-button Call Control Dock (with *Audio FX* shortcut).
   - Active **1:1 Video Call**: Full-bleed remote video stage, 60fps signal pill, floating draggable `104 × 148 dp` PiP self-view card with camera flip, and glass bottom dock.
2. **Group Audio & Group Video Calls** *(Flow 17)*:
   - **Group Audio Call**: 2-column participant tile grid with active-speaker indigo borders, equalizer bars, mic mute pills, plus *Raise Hand*, *Invite Link*, and *Call Chat* strip.
   - **Group Video Call**: 2 × 2 video feed grid with speaker halo highlights, name/mic overlays, screen-share button, layout toggle, and audio-only overflow participant strip.
3. **Planned Calling Extras** *(from original roadmap)*:
   - **Camera Filters** in video calls.
   - **Video Call Recording** and **Audio Call Recording**.
4. **Call History & Diagnostics** *(Flow 07)*:
   - Top navigation **Calls** tab logging Audio & Video calls (`Incoming`, `Outgoing`, `Missed`, `Declined`, `Audio-switched-to-Video`), Missed filter tab, and **Call Info Detail** diagnostics screen.
5. **Audio Call DSP & Call Screen Customization** *(Flow 08 — detailed in [[Settings]] and [[Customization]])*:
   - Presets (*Adaptive*, *Voice Clarity*, *Studio HD*, *Low Data*), AI Noise Suppression levels, Mic Gain Boost (`+4.0 dB`), output device routing, live dBFS mic test meter, AEC/AGC/Voice Isolation, and custom Call Screen appearance presets.

---

## 5. Stories & Public Reels
1. **Stories Tab Switcher** *(Flow 13)*:
   - Top switcher between **My Connections** stories feed and **Public Stories**.
2. **Connections Stories & Creation Studio** *(Flow 13)*:
   - Up to 5-minute stories with 24-hour visibility.
   - Unviewed & viewed story rings, **Add Story Media Studio** (Photo/Video), **Add Text Story** studio (font styles & gradient backgrounds), **Story Viewer**, and **My Story Viewers** sheet with reaction badges.
   - Story sharing audiences: *Public*, *All connections*, *Close friends*, *Selected contacts only*, *All contacts except excluded*.
3. **Public Stories — Reels Viewing Experience** *(Flow 13)*:
   - **Full-bleed vertical Reels feed** directly inside the Public Stories tab + immersive Reel Viewer.
   - Shows creator handle (`@userid`), network degree badge (`2nd` / `3rd` / `Public`), mutual count, topic filter chips (`For You`, `2nd / 3rd`, `Audio & UI`), right-side vertical action rail (`Like`, `Reply`, `Add`, `Share`), inline **Connect** button, swipe-up transition cue, and direct **Reply** composer bar (governed by [[Settings]] → *Who can reply to my stories*).

---

## 6. Social Graph, People & Discover
1. **Populated People Tab** *(Flow 22)*:
   - Sub-tabs for **Connections** directory (`Online Now` strip, alphabetical list, direct Call/Message actions) and **Discover**.
2. **Discover Network (`2nd` & `3rd` Degree + Nearby)** *(Flows 09, 22)*:
   - Unified **Discover** feed displaying `2nd` and `3rd` degree contacts together with inline degree tags (`2nd` / `3rd`) instead of split lists.
   - Overlapping mini-avatar mutuals stack showing mutual connection paths (e.g., *"3 mutuals: Maya Lin, Arjun Patel +1"*), filter chips (`All`, `2nd Degree`, `3rd Degree`, `Most Mutuals`), and 1-tap **Connect** button.
   - Supports **nearby location-based people discovery** *(from roadmap)*.
3. **New Message FAB** *(Flow 09)*:
   - Floating Action Button on Home Inbox opens options to select from **1st-degree Connections**, **Add New Connection by `@User ID`**, or jump to **Discover (`2nd`/`3rd`)**.
4. **Connection Requests Inbox** *(Flow 22)*:
   - Segmented **Received** / **Sent** requests showing mutual count, degree tag, intro note, and **Accept** / **Ignore** buttons.

---

## 7. Profile, Shared Gallery, Security & Privacy Highlights
> Full toggle & option breakdown documented in [[Settings]].

1. **Peer Contact Info & Shared Media Gallery** *(Flow 20)*:
   - Contact card with `@userid`, degree badge, Audio/Video/Search/Mute actions, Bio, `Media, Docs, Links & Voice` 4-tab explorer, Chat Lock, Disappearing Timer, Safety Code, Block & Report.
2. **End-to-End Encryption & Verification** *(Flows 08, 23)*:
   - Security notifications on key changes, 60-digit safety number grid, and scannable QR verification.
3. **Privacy Granularity**:
   - **Reciprocal Read Receipts**, **Profile Photo Visibility** (*Public*, *Contacts only*, *Close friends*, *Selected contacts*, *Contacts except excluded*), **Discover Audience**, **Mutual Connection Visibility**, **Story Reply Permissions**, **Group Add & Join Approval**, and **Chat Lock Biometric Vault** *(Flow 11)*.
4. **Full Block & Unblock Flows** *(Flows 22, 24)*:
   - Block & optional Report confirmation modal inside **Chat Screen**; blocked chat top banner + locked footer with **Unblock** / **Delete Chat**; **History Screen** quick Block action, `Blocked` row badge & quick Unblock sheet; and **Settings → Blocked Contacts** management & Unblock dialog.

---

## 8. Empty States, Navigation & Design System Foundations
1. **Complete Empty States** *(Flow 14)*:
   - Dedicated first-run empty screens across **Home (Inbox)**, **Messages (New Chat with Icebreakers)**, **Calls**, **People**, and **Stories**.
2. **Themes, Textures & User Personalization**:
   - Full **Light Mode & Dark Mode** support across screens, vector chat wallpapers, call screen theming, and 14 predefined + custom color palettes documented in [[Customization]].
3. **Android 1:1 XML Component Spec Sheets** *(Flows C1, C2)*:
   - Isolated component sheets (`410 dp wide`) for History Cards, Message Bubbles, Edited/Deleted tombstones, Live Poll cards, Call Dock, Attachment Squircles, Request Cards, and Audio dBFS Meter.
