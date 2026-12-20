# Data Center Operations Lab

A browser-based monitoring simulator for exploring the relationship between server telemetry, rack capacity, and incident triage. Built as an AI-assisted learning project for Robiul Hossen's IT infrastructure and cybersecurity portfolio.

**[Try the portfolio demo](https://robiul07.github.io/dashboard.html)** · **[Portfolio](https://robiul07.github.io/)**

## Features

- Six fictional rack-mounted servers with CPU, memory, inlet temperature, power and device state.
- Four deterministic scenarios: normal operation, cooling failure, high CPU load and device outage.
- Per-device utilization bars, aggregate measurements, equipment inventory, and threshold-based training alerts.
- Step-by-step simulation controls and CSV snapshot export in the standalone version.
- Pure, independently testable JavaScript telemetry and analysis functions. No dependencies or external API calls.

## Run locally

Clone this repository and open `index.html` in a modern browser. Alternatively, run a local server from the repository directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Select a scenario, advance the simulation, and export a CSV snapshot.

## Automated tests

Requires Node.js 18 or later.

```sh
node --test simulation.test.js
```

Nine tests cover normal operation, heating, CPU load, outage, deterministic results, bounded metrics, empty input, invalid parameters and CSV output.

## Structure

| File | Purpose |
| --- | --- |
| index.html | Responsive interface |
| simulation.js | Telemetry model, aggregation, alerts and CSV |
| app.js | Browser rendering and interactions |
| simulation.test.js | Automated checks |

## Scope and limitations

This is a fictional training environment, not production monitoring software. The illustrative thresholds are not hardware safety limits or employer policy. It does not access or represent any real data center, employer inventory, credentials, or systems. AI-assisted learning project; no independent production experience implied.
