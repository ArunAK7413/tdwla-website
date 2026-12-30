# TDWLA Website

Responsive English/Malayalam website for the Trivandrum District Weightlifting Association.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev -- --host 0.0.0.0
```

Open the local URL shown by Vite. For phone testing, connect the phone and computer to the same Wi-Fi and open the Network URL printed by Vite.

## Current implementation

- Public bilingual homepage with TDWLA branding.
- Admin workspace preview with overview, affiliated club entry, and athlete record entry.
- Athlete records are entered by the association administrator using details received from clubs. Clubs do not have login accounts.
- Search and delete controls for demo club and athlete records.

## Important prototype limitation

The admin workspace is currently a front-end development preview. Records are stored in the browser's local storage on that device only. There is no secure login, shared database, server-side authorization, backup, or multi-device synchronization yet. Do not enter real personal or sensitive athlete information and do not publish this preview as a production admin system.

## Next production steps

1. Configure PostgreSQL/Supabase database and schema.
2. Implement secure administrator authentication and role-based access.
3. Move all record operations to protected server-side database functions.
4. Add validation, audit logs, backups, privacy controls and consent/retention policies.
5. Test before public deployment.
