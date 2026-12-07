const $ = (id) => document.getElementById(id);

function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "0 B";

    const units = ["B", "KB", "MB", "GB", "TB"];
    const index = Math.min(
        Math.floor(Math.log(bytes) / Math.log(1024)),
        units.length - 1
    );

    return (bytes / Math.pow(1024, index)).toFixed(2) + " " + units[index];
}

function makeCell(value) {
    const cell = document.createElement("td");
    cell.textContent = value ?? "";
    return cell;
}

async function loadNetwork() {
    try {
        const response = await fetch("/api/network", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`Network API error: ${response.status}`);
        }

        const data = await response.json();

        $("total-interfaces").textContent = data.total;
        $("connected-interfaces").textContent = data.connected;

        let sent = 0;
        let received = 0;

        const table = $("interface-table");
        table.replaceChildren();

        data.interfaces.forEach(item => {
            sent += item.sent;
            received += item.received;

            const row = document.createElement("tr");
            row.appendChild(makeCell(item.name));
            row.appendChild(makeCell(item.ip));

            const statusCell = document.createElement("td");
            const badge = document.createElement("span");

            badge.className = "state " +
                (item.status === "Connected" ? "connected" : "disconnected");
            badge.textContent = item.status;

            statusCell.appendChild(badge);
            row.appendChild(statusCell);

            row.appendChild(makeCell(formatBytes(item.sent)));
            row.appendChild(makeCell(formatBytes(item.received)));

            table.appendChild(row);
        });

        $("data-sent").textContent = formatBytes(sent);
        $("data-received").textContent = formatBytes(received);
        $("last-updated").textContent =
            "Updated " + new Date().toLocaleTimeString();

    } catch (error) {
        console.error("Could not load network data:", error);
        $("interface-table").textContent =
            "Unable to load network data. Check the Flask server.";
    }
}

async function loadEvents() {
    try {
        const response = await fetch("/api/events", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`Events API error: ${response.status}`);
        }

        const events = await response.json();
        const table = $("event-table");
        table.replaceChildren();

        if (!Array.isArray(events) || events.length === 0) {
            table.textContent = "No diagnostic events recorded yet.";
            return;
        }

        events.forEach(event => {
            const row = document.createElement("tr");

            row.appendChild(makeCell(event.created_at));
            row.appendChild(makeCell(event.event_type));
            row.appendChild(makeCell(event.target));

            const resultCell = document.createElement("td");
            const badge = document.createElement("span");

            badge.className = "state " +
                (event.result === "Success" ? "connected" : "disconnected");
            badge.textContent = event.result ?? "Unknown";

            resultCell.appendChild(badge);
            row.appendChild(resultCell);

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Could not load event history:", error);
        $("event-table").textContent = "Unable to load event history.";
    }
}

const pingForm = $("ping-form");

if (pingForm) {
    pingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const target = $("ping-target").value.trim();
        const button = $("ping-button");
        const resultBox = $("ping-result");

        if (!target) {
            resultBox.textContent = "Enter an IP address or hostname.";
            resultBox.className = "ping-result result-failed";
            return;
        }

        button.disabled = true;
        button.textContent = "Testing...";
        resultBox.textContent = "Running connectivity test...";
        resultBox.className = "ping-result";

        try {
            const response = await fetch("/api/diagnostics/ping", {
                method: "POST",
                cache: "no-store",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ target })
            });

            const data = await response.json();

            resultBox.textContent =
                (data.message || "Diagnostic completed.") +
                (data.output ? "\n\n" + data.output : "");

            resultBox.className = "ping-result " +
                (data.success ? "result-success" : "result-failed");

        } catch (error) {
            console.error("Ping request failed:", error);
            resultBox.textContent =
                "Unable to complete the diagnostic request.";
            resultBox.className = "ping-result result-failed";

        } finally {
            button.disabled = false;
            button.textContent = "Run ping test";

            // Refresh event history after every ping attempt,
            // including failed and timed-out requests.
            await loadEvents();
        }
    });
}

// Initial dashboard load
loadNetwork();
loadEvents();

// Refresh dashboard data periodically
setInterval(loadNetwork, 5000);
setInterval(loadEvents, 5000);