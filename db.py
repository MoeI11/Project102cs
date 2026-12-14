# ============================================================
# db.py  (Judy)
# Everything about connecting to the database, plus the error()
# helper that every other file uses to send back error messages.
# ============================================================

import os                                   # to build file paths
import sqlite3                              # Python's built-in database library
from flask import g, jsonify                # g = a place to keep things during one request

BACKEND_FOLDER = os.path.dirname(os.path.abspath(__file__))       # the folder this file is in
DB_PATH = os.path.join(BACKEND_FOLDER, "akelny.db")               # the database file lives next to it
SCHEMA_PATH = os.path.join(BACKEND_FOLDER, "schema.sql")          # the file with all the CREATE TABLE commands


def get_db():
    """Give back a connection to the database (one per request)."""
    if "db" not in g:                                   # first time in this request?
        g.db = sqlite3.connect(DB_PATH)                 # open the database file
        g.db.row_factory = sqlite3.Row                  # rows can now be read like dicts: row["name"]
        g.db.execute("PRAGMA foreign_keys = ON")        # make SQLite check the links between tables
    return g.db                                         # same connection for the rest of the request


def close_db(exception=None):
    """Close the connection at the end of every request."""
    db = g.pop("db", None)                              # take it out of g (None if it was never opened)
    if db is not None:
        db.close()                                      # close the file


def init_db():
    """Create the tables, and fill them with starter data the first time."""
    from seed import seed_database                      # imported here so the files don't import each other in a loop

    conn = sqlite3.connect(DB_PATH)                     # a direct connection (not inside a request)
    schema_file = open(SCHEMA_PATH, encoding="utf-8")
    conn.executescript(schema_file.read())              # run every CREATE TABLE in schema.sql
    schema_file.close()

    count = conn.execute("SELECT COUNT(*) FROM restaurants").fetchone()[0]   # how many restaurants are saved?
    if count == 0:                                      # empty database = first run
        seed_database(conn)                             # put in the starter restaurants, dishes, options, promos
        conn.commit()                                   # save the changes to the file
    conn.close()


def error(message, status=400):
    """Send back an error in the same shape every time: {"error": "..."}."""
    return jsonify({"error": message}), status          # 400 = bad input, 404 = not found
