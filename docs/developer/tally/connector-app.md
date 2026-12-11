# The Connector App

The Bizmitra Connector App is a Windows application installed on a machine that can reach TallyPrime over the local network.

## What it does

1. Maintains an outbound connection to Bizmitra.
2. Collects work it is authorized to perform.
3. Executes that work against the local TallyPrime instance.
4. Reports results back.

That is the whole job. It holds no business logic of yours and makes no decisions about your data.

## Requirements

| Requirement | Detail |
|---|---|
| Operating system | Windows |
| Network | Outbound HTTPS to Bizmitra |
| Tally access | Able to reach the TallyPrime instance over the local network |
| Tally state | Running, with the target company open |
| Availability | Online when work needs to run |

**No inbound connectivity is required.** No port forwarding, no static IP, no firewall exception for incoming traffic. This is usually the deciding factor for a customer's IT policy, and worth saying explicitly when you ask them to install it.

## Where to install it

On the machine that runs Tally, or one on the same network that can reach it.

In practice the Tally machine itself is the safer choice for smaller customers — fewer moving parts, no dependency on a network path that someone will change. Larger customers running Tally on a server should install the Connector there rather than on a workstation that gets shut down at night.

## Availability and its consequences

The Connector must be online for work to run. When it is not:

- Reads return stale data or nothing.
- Writes queue rather than fail outright.
- Health checks report the Connector as unavailable.

This is the operational reality of integrating with desktop software. Design for it:

- Check [company health](/developer/tally/company-health) before acting.
- Treat "Connector offline" as a distinct, recoverable state in your product — not a generic error.
- Tell the user something useful. "Your accounting connection is offline — check that the Tally computer is switched on" is actionable. "Sync failed" is not.

## Branding

A Connector generated for your application carries your product's identity. Your customer installs something recognizable rather than an unfamiliar utility, which materially reduces onboarding friction.

Generation and distribution are covered in the **Connectors** section, not yet published.

## Managing installations

Once paired, a Connector is manageable through the API — list, inspect, review job history, rename, disable, enable, remove. See [Connectors](/developer/platform-concepts/connectors).

Two habits worth adopting from the first customer:

**Rename every connector during onboarding.** `DESKTOP-4F9J2K1` is useless in a support ticket. `Acme Ltd — Accounts PC` answers the question immediately.

**Expose job history to your support team.** `GET /api/v1/connectors/{machine}/jobs` usually contains the answer to "it stopped working" before anyone has to contact the customer.

## What the customer sees

Worth knowing, because your support team will be asked about it and because it changes what a customer can tell you.

- **Health checks.** The app tests each part separately — server connection, network, authentication, Tally, the loaded company, the sync queue, reports, version — and explains whatever is failing. A customer can tell you *which* part is broken without you guessing.
- **Failures carry a plain-language reason and an error code.** The code is the support reference; it matches the `error_code` you read from the API, so a customer quoting one gives you something you can look up directly.
- **An auth rejection is distinguished from being offline.** If your application disables a Connector or removes its pairing, the app stops and says the server refused it rather than retrying in a loop. Expect the customer to notice promptly and ask why.
- **Diagnostic logs are client-controlled.** Support can request a log or temporary detailed logging, and the customer approves or declines it in the app. Nothing is collected from their machine without that approval — which is a reasonable thing to tell a customer's IT department up front.
- **Several customers can share one machine.** See [One machine, several customers](/developer/tally/pairing#one-machine-several-customers).

The end-user documentation for all of this is in the [Tally Connector](/tally-connector/) section — link customers there rather than restating it.

## Security posture

- The Connector runs inside the customer's network and reaches out. Bizmitra never initiates a connection into their environment.
- It performs only work authorized for the paired application, customer, and company.
- Pairing uses a short-lived code, so your API secret never touches the customer's machine.
- A Connector binds to one server, and that binding is enforced — a Connector configured for one server cannot send its credentials to another by accident. Sandbox and production share the same servers, so this does not split them: the same Connector download serves both, and the API key decides which companies a pairing covers. See [What "sandbox" means here](/developer/getting-started/sandbox#what-sandbox-means-here).
- It needs outbound HTTPS to `drushtant.com` and `bizmitra.io`, and nothing inbound. See [Network requirements](/developer/getting-started/sandbox#network-requirements).
- Disabling a Connector stops it taking work without destroying the pairing.

## Installation and troubleshooting for end users

Install, pairing, companies, sync settings, health, troubleshooting and the FAQ live in the [Tally Connector](/tally-connector/) section, written for the person doing the installing: [Install and pair](/tally-connector/install-and-pair), [Troubleshooting](/tally-connector/troubleshooting) and the [FAQ](/tally-connector/faq). Link your customers there rather than reproducing the steps in your own documentation, so they stay current.
