
from flask import Flask, render_template, jsonify, request
import subprocess
import platform
import ipaddress
import re

from network_monitor import get_system_summary
from database import initialize_database, save_event, get_events

app = Flask(__name__)

initialize_database()


def valid_target(target):
    try:
        ipaddress.ip_address(target)
        return True
    except ValueError:
        return bool(re.fullmatch(
            r"(?=.{1,253}$)[a-zA-Z0-9.-]+",
            target
        ))


@app.route("/")
def dashboard():
    return render_template("index.html")


@app.route("/api/network")
def network_data():
    return jsonify(get_system_summary())


@app.route("/api/events")
def event_data():
    return jsonify(get_events())


@app.route("/api/diagnostics/ping", methods=["POST"])
def ping_diagnostic():
    data = request.get_json(silent=True) or {}
    target = str(data.get("target", "")).strip()

    if not target or not valid_target(target):
        return jsonify({
            "success": False,
            "message": "Enter a valid IP address or hostname."
        }), 400

    flag = "-n" if platform.system() == "Windows" else "-c"

    try:
        result = subprocess.run(
            ["ping", flag, "4", target],
            capture_output=True,
            text=True,
            timeout=12
        )

        success = result.returncode == 0
        output = (result.stdout or result.stderr)[-2000:]

        save_event(
            "PING TEST",
            target,
            "Success" if success else "Failed",
            output
        )

        return jsonify({
            "success": success,
            "target": target,
            "message": "Host reachable" if success else "Host unreachable",
            "output": output
        })

    except subprocess.TimeoutExpired:
        save_event(
            "PING TEST",
            target,
            "Timeout",
            f"Ping command timed out while testing {target}."
        )
        return jsonify({
            "success": False,
            "target": target,
            "message": "Ping request timed out."
        }), 408


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
