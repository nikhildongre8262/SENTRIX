
import psutil
import socket


def get_network_info():
    interfaces = psutil.net_if_addrs()
    stats = psutil.net_if_stats()
    counters = psutil.net_io_counters(pernic=True)

    results = []

    for name, addresses in interfaces.items():
        ipv4 = [
            address.address
            for address in addresses
            if address.family == socket.AF_INET
        ]

        if not ipv4:
            continue

        status = stats[name].isup if name in stats else False
        traffic = counters.get(name)

        results.append({
            "name": name,
            "ip": ipv4[0],
            "status": "Connected" if status else "Disconnected",
            "sent": traffic.bytes_sent if traffic else 0,
            "received": traffic.bytes_recv if traffic else 0
        })

    return results


def get_system_summary():
    interfaces = get_network_info()

    return {
        "interfaces": interfaces,
        "connected": sum(
            1 for item in interfaces
            if item["status"] == "Connected"
        ),
        "total": len(interfaces)
    }
