
import sqlite3
import os
from datetime import datetime

DB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sentrix.db")

def initialize_database():
    with sqlite3.connect(DB) as con:
        con.execute("""
            CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                event_type TEXT NOT NULL,
                target TEXT,
                result TEXT,
                details TEXT,
                created_at TEXT NOT NULL
            )
        """)


def save_event(event_type, target, result, details=""):
    with sqlite3.connect(DB) as con:
        con.execute("""
            INSERT INTO events (
                event_type,
                target,
                result,
                details,
                created_at
            )
            VALUES (?, ?, ?, ?, ?)
        """, (
            event_type,
            target,
            result,
            details,
            datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        ))


def get_events(limit=100):
    with sqlite3.connect(DB) as con:
        con.row_factory = sqlite3.Row

        rows = con.execute("""
            SELECT * FROM events
            ORDER BY id DESC
            LIMIT ?
        """, (limit,)).fetchall()

    return [dict(row) for row in rows]
