---
title: License keys
description: Find your key, unlock the Library, and use the key with the CLI, the shadcn registry and the MCP server.
group: Tools
order: 74
---

The full collection is a one-time purchase through Polar. Your purchase includes a **license key**. Enter it in the Library to see and animate Pro items, copy their install code, and access paid downloads. You can also use the key with the [CLI](/docs/cli), the [shadcn registry](/docs/shadcn) or the [MCP server](/docs/mcp) to install Pro items as source.

## 1. Find your key

1. After checkout, Polar emails a receipt with a link to your **customer portal**.
2. Sign in to the portal with the email you used at checkout. Polar emails you a one-time code.
3. Open your MorpCons purchase. The **license key** is listed under its benefits, ready to copy.

The same purchase also lists the full ZIP as a **downloadable file**, so you can download it straight from the portal too.

## 2. Unlock the Library

1. Open the [Library](/library) and choose **I have a license key**.
2. Paste the key and choose **Unlock Library**.
3. The site checks the key with Polar on the server. If it is valid for MorpCons, the dialog shows **Full Library unlocked**, and every paid icon page shows its install code and downloads.

You can reopen the dialog at any time (the **Unlocked** button in the header) to see the license status, use a different key, or **Lock Library** on that browser.

## 3. Use the key in tools

The CLI, the shadcn registry and the MCP server all read the key from one environment variable, `MORPCONS_LICENSE_KEY`. Put it in a file that isn't committed, such as `.env.local`:

```bash
MORPCONS_LICENSE_KEY=your-license-key
```

- In CI, store it as a secret and expose it as `MORPCONS_LICENSE_KEY` to the job.
- The tools send the key only in an `Authorization: Bearer` header to this site, over HTTPS. They never print it or write it to disk.
- Free items never need a key.

## What each message means

| Message | Why | What to do |
| --- | --- | --- |
| *We couldn't find that key* | Typo, a partial paste, or the key doesn't exist | Copy the key again from the portal |
| *This key has expired* | The key has an expiry date that has passed | Contact support |
| *This key has been revoked* | The purchase was refunded or the benefit was revoked | Contact support if unexpected |
| *This key has been disabled* | The seller disabled the key | Contact support |
| *Valid, but for a different product* | It's a real key, but not for MorpCons | Use the key from your MorpCons purchase |
| *Too many attempts* | Rate limit: 6 attempts per 15 minutes per network | Wait and try again |
| *License unlock isn't available here* | The site isn't connected to Polar (demo deployment) | Download from your Polar portal instead |

## Privacy and security

- Your key is sent once, over HTTPS, to this site's server, which checks it with Polar. It is **not stored** in your browser, in `localStorage`, or in any URL, and it isn't logged.
- After a successful check, the server sets a signed, `HttpOnly` session cookie that holds only the license's internal id. Page scripts cannot read it.
- Every paid download re-checks the license with Polar. A refunded or disabled key stops working immediately, even in a browser that unlocked earlier.

## The key and your code

The key protects access to **downloads and updates**. The code you download contains **no license checks** and never phones home, and the key is never needed at runtime. What you may do with the code is set by the [license terms](/docs/license). Keep your key private; team licenses may share one key within the team.
