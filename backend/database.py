import psycopg2
import os

# ── Database connection settings ───────────────────────────
DB_CONFIG = {
    "dbname":   "ai_health_app",
    "user": "shresthagoswami36",
    "password": "",
    "host":     "localhost",
    "port":     "5432"
}

def get_connection():
    """Returns a fresh DB connection."""
    return psycopg2.connect(**DB_CONFIG)

def create_tables():
    """Creates all tables if they don't already exist."""
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id         SERIAL PRIMARY KEY,
            name       VARCHAR(100),
            email      VARCHAR(200) UNIQUE,
            created_at TIMESTAMP DEFAULT NOW()
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS scans (
            id         SERIAL PRIMARY KEY,
            user_id    INTEGER REFERENCES users(id),
            image_path VARCHAR(300),
            scanned_at TIMESTAMP DEFAULT NOW()
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS results (
            id          SERIAL PRIMARY KEY,
            scan_id     INTEGER REFERENCES scans(id),
            condition   VARCHAR(100),
            confidence  FLOAT,
            detected_at TIMESTAMP DEFAULT NOW()
        );
    """)

    conn.commit()
    cur.close()
    conn.close()
    print("Tables created successfully!")

# Run this file directly to set up your DB:
# python database.py
if __name__ == '__main__':
    create_tables()