\# SENTRIX — Network Operations \& Diagnostics Dashboard



SENTRIX is a local web-based dashboard for viewing network interface information and performing connectivity diagnostics. It provides a simple interface for checking network status, testing reachability, and reviewing recorded diagnostic events.



> \*\*Project status:\*\* Personal portfolio project. Designed for local use and learning; not intended to replace enterprise network monitoring or security tools.



\## Overview



Network troubleshooting often involves switching between command-line utilities and system information screens. SENTRIX brings selected network information and ping diagnostics into one local dashboard.



The application uses a Python and Flask backend, a browser-based interface, and SQLite to store diagnostic event history.



\## Features



\- \*\*Network overview:\*\* Displays network-related status and activity information available from the local system.

\- \*\*Network interfaces:\*\* Shows available interface information, including interface status and network details.

\- \*\*Connectivity diagnostics:\*\* Runs ping tests against an IP address or hostname.

\- \*\*Diagnostic results:\*\* Displays successful, failed, and timed-out ping outcomes.

\- \*\*Input validation:\*\* Rejects blank or invalid diagnostic targets.

\- \*\*Event history:\*\* Records diagnostic activity in a local SQLite database.

\- \*\*Recent events:\*\* Displays the latest recorded diagnostics in the dashboard.

\- \*\*Local persistence:\*\* Retains recorded events across application restarts.



\## Technology Stack



| Component | Technology |

|---|---|

| Backend | Python, Flask |

| Network information | Python network-monitoring module |

| Database | SQLite |

| Frontend | HTML, CSS, JavaScript |

| Version control | Git, GitHub |



\## Project Structure



```text

SENTRIX/

├── app.py                 # Flask application and diagnostic routes

├── database.py            # SQLite initialization and event storage

├── network\_monitor.py     # Network information and monitoring logic

├── requirements.txt       # Python dependencies

├── static/

│   ├── app.js             # Frontend behavior

│   └── style.css          # Dashboard styling

├── templates/

│   └── index.html         # Dashboard page

├── .gitignore

└── README.md

```



\## Requirements



\- Python 3.12 recommended

\- Git

\- Windows, or another operating system supported by the project's dependencies



\## Setup



\### 1. Clone the repository



```powershell

git clone https://github.com/nikhildongre8262/SENTRIX.git

cd SENTRIX

```



\### 2. Create and activate a virtual environment



```powershell

py -3.12 -m venv .venv

.\\.venv\\Scripts\\Activate.ps1

```



If PowerShell blocks activation for this session, run:



```powershell

Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned

.\\.venv\\Scripts\\Activate.ps1

```



\### 3. Install dependencies



```powershell

python -m pip install --upgrade pip

pip install -r requirements.txt

```



\### 4. Run the application



```powershell

python app.py

```



Open the local address printed by Flask in your browser. The default development address is commonly:



```text

http://127.0.0.1:5000

```



Use `Ctrl+C` in the terminal to stop the application.



\## Using SENTRIX



1\. Open the dashboard in your browser.

2\. Review the network overview and available interfaces.

3\. Open the connectivity diagnostics section.

4\. Enter an IP address or hostname, such as `8.8.8.8` or `google.com`.

5\. Run the ping test and review the displayed result.

6\. Check Recent Events or Event History to review recorded diagnostic activity.



A ping result indicates network reachability at the time of the test. It does not by itself confirm that a particular application or service is working.



\## Testing and Verification



The following checks were manually performed during local project verification:



| Test | Expected behavior | Verification |

|---|---|---|

| Dashboard loads | Dashboard and network information are displayed | Verified |

| Network interfaces | Interface information is displayed | Verified |

| Ping a reachable target | Successful result and diagnostic event are recorded | Verified using `8.8.8.8` and `google.com` |

| Ping an unreachable/reserved target | Failure or timeout is displayed and recorded | Verified using `192.0.2.1`; timeout event was recorded |

| Blank diagnostic target | Validation message is shown; no successful event is created | Verified |

| Invalid diagnostic target | Validation message is shown; application does not crash | Verified |

| Event persistence | Previously recorded events remain after restarting the app | Verified |



These are manual checks, not an automated test suite.



\## Data and Privacy



SENTRIX stores diagnostic event history locally using SQLite. The database is created by the application and is not required to be committed to the repository.



Do not commit local databases, credentials, tokens, or other sensitive information. The repository's `.gitignore` excludes common local database and environment files.



\## Limitations



\- SENTRIX is a local project and has not been designed or validated for production deployment.

\- Ping results depend on network conditions, target availability, and firewall or network policies.

\- Interface and traffic information depends on what the host operating system and monitoring code expose.

\- The project does not provide enterprise alerting, centralized monitoring, identity and access management, or security incident detection.



\## Future Improvements



Possible future enhancements include:



\- Automated tests for diagnostic routes and event storage

\- Improved error reporting and diagnostic history filtering

\- Additional network health indicators

\- Exporting diagnostic history

\- Deployment and security hardening for controlled shared use



\## Author



\*\*Nikhil Dongare\*\*



GitHub: \[@nikhildongre8262](https://github.com/nikhildongre8262)



\## Repository



\[github.com/nikhildongre8262/SENTRIX](https://github.com/nikhildongre8262/SENTRIX)

