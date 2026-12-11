# Tally Connector

The Bizmitra Connector App is a small Windows application that lets an authorized service exchange data with TallyPrime — without exposing Tally to the internet.

This section is for the people who **install and run** the Connector: business owners, accountants, and the support staff who help them. It assumes no interest in the API.

::: tip Integrating with Bizmitra as a developer?
The API-level detail is in the [Developer Platform](/developer/) section — [The Connector App](/developer/tally/connector-app), [Pairing](/developer/tally/pairing), [Company health](/developer/tally/company-health) and [Managing connectors](/developer/platform-concepts/connectors).
:::

## Tally is on a private IP. How does Bizmitra reach it?

It doesn't need to. Bizmitra never connects into your network. The Connector, running next to Tally, makes every connection itself:

1. It asks Bizmitra over outbound HTTPS, every 30 seconds by default, whether there is work for your open companies. Any waiting job comes back in the reply.
2. It carries the job out against TallyPrime on your local network (`localhost:9000` by default).
3. It posts the result back to Bizmitra, again outbound.

So a normal office router is enough: no port forwarding, no static IP, no inbound firewall rule. A locked-down network needs to allow outbound HTTPS (port 443) to `drushtant.com` and `bizmitra.io`.

The full request sequence, and a walkthrough that proves it end to end with a test company, are in the [Sandbox quickstart](/developer/getting-started/sandbox#how-does-bizmitra-reach-tallyprime-on-a-private-network).

## Start here

| Page | What it answers |
|---|---|
| [How it all fits together](/tally-connector/how-it-works) | The app, the pairing code, and the two kinds of "company" |
| [Install and pair](/tally-connector/install-and-pair) | Getting it running the first time |
| [Adding and changing companies](/tally-connector/companies) | Add a company, swap one for another, stop syncing one |
| [Several customers on one computer](/tally-connector/companies#several-customers-on-one-computer) | Running more than one client's books from one install |
| [The app, screen by screen](/tally-connector/app-screens) | Home, Companies, Sync, Health, Help and Settings, button by button |
| [Sync settings](/tally-connector/sync-settings) | Business hours, Paused, and how hard the Connector works Tally |
| [Health checks](/tally-connector/health) | What the Connector says about its own state |
| [Troubleshooting](/tally-connector/troubleshooting) | Tally freezing, nothing syncing, wrong data |
| [Sharing logs with support](/tally-connector/support-logs) | What support can ask for, and what you approve |
| [FAQ](/tally-connector/faq) | The questions that come up most |

## Finding your way around the app

| Screen | What is on it |
|---|---|
| **Home** | One status, and the next step if something needs you |
| **Companies** | **Linked** — what is syncing, with the account company beside it. **Available in Tally** — Tally companies you can add |
| **Sync** | **Now**, **History**, **Vouchers**, **Needs attention**, **Reports** |
| **Health** | **Checks**, **Activity**, **Logs** |
| **Help** | Getting started (including **Replay intro**), troubleshooting, shortcuts, contact support, what's new |
| **Settings** | General, Tally connection, Sync schedule, Notifications, Updates, Advanced, About |

Press **Ctrl + K** anywhere to search or run a command.

## What it does

The Connector runs on a Windows computer that can reach TallyPrime. It keeps an outbound connection to Bizmitra, collects work it has been authorized to perform, carries it out in Tally, and reports the result back.

```mermaid
flowchart LR
    S["Your service"] --> B["Bizmitra"]
    B -.->|"no inbound connection"| N
    subgraph N["Your office network"]
      C["Connector App"] --> T["TallyPrime"]
    end
    C -->|"outbound HTTPS"| B
```

## What it needs

| | |
|---|---|
| **Computer** | Windows, able to reach TallyPrime over your network |
| **TallyPrime** | Running, with the relevant company open |
| **Internet** | An ordinary outbound connection |
| **Firewall changes** | None |

**Nothing needs to be opened up.** The Connector reaches out to Bizmitra; Bizmitra never connects into your network. No port forwarding, no static IP, no incoming firewall rule.

## Where to install it

On the computer that runs TallyPrime, or another on the same network that can reach it.

If Tally runs on a server, install the Connector there rather than on a workstation someone switches off at the end of the day.

**One install per machine, not per company.** A single Connector syncs as many Tally companies as you link to it. See [How it all fits together](/tally-connector/how-it-works).

## While it is running

The Connector needs the computer switched on and TallyPrime open for syncing to happen. If either stops, syncing pauses and resumes automatically once things are back.

This covers most of what goes wrong:

| What you see | What to check |
|---|---|
| Nothing is syncing | Is the computer switched on and awake? |
| Connected, but no data | Is TallyPrime running? |
| Connected, but the wrong data | Is the right company open in Tally? |
| Stopped after an office move | The computer may have a new network connection |

**Health → Checks** tests each of these and says which one is failing. More detail in [Troubleshooting](/tally-connector/troubleshooting).

## Getting help

**Help → Contact support** inside the app gathers the technical detail for you and shows you what it will share before anything is sent.

Otherwise contact whoever provided your Bizmitra connection — usually the software company whose product you are connecting to Tally. They can see whether your Connector is online and what it has been doing.

For anything else, [contact Bizmitra](https://bizmitra.io/contact).
