# SENTRIX - Network Operations & Diagnostics Dashboard

SENTRIX is a local web-based dashboard for viewing network interface information and performing connectivity diagnostics. It brings selected network information, ping testing, and diagnostic event history into one interface.

> **Project status:** Personal portfolio project for local use and learning. It is not intended to replace enterprise network monitoring or security tools.

## Overview

Network troubleshooting often involves switching between command-line utilities and system information screens. SENTRIX provides a simple dashboard to review available network information, test connectivity, and inspect recorded diagnostic events.

The application uses a Python and Flask backend, a browser-based interface, and SQLite for local event storage.

## Features

- **Network overview:** Displays network-related status and activity information available from the local system.
- **Network interfaces:** Shows available interface information, including status and network details.
- **Connectivity diagnostics:** Runs ping tests against an IP address or hostname.
- **Diagnostic results:** Displays successful, failed, and timed-out ping outcomes.
- **Input validation:** Rejects blank or invalid diagnostic targets.
- **Event history:** Records diagnostic activity in a local SQLite database.
- **Recent events:** Displays recent diagnostic activity in the dashboard.
- **Local persistence:** Retains recorded events across application restarts.

## Technology Stack

| Component | Technology |
|---|---|
| Backend | Python, Flask |
| Network information | Python network-monitoring module |
| Database | SQLite |
| Frontend | HTML, CSS, JavaScript |
| Version control | Git, GitHub |

## Project Structure

```text
SENTRIX/
├── app.py                 # Flask application and diagnostic routes
├── database.py            # SQLite initialization and event storage
├── network_monitor.py     # Network information and monitoring logic
├── requirements.txt       # Python dependencies
├── static/
│   ├── app.js             # Frontend behavior
│   └── style.css          # Dashboard styling
├── templates/
│   └── index.html         # Dashboard page
├── .gitignore
└── README.md
