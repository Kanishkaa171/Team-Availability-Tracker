from flask import Flask, app, jsonify, request, send_from_directory
from flask_cors import CORS
import sqlite3

app = Flask(
    __name__,
    static_folder='../frontend',
    static_url_path=''
)
CORS(app)

DATABASE = 'team.db'


def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db_connection()

    conn.execute('''
        CREATE TABLE IF NOT EXISTS team_members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            available BOOLEAN DEFAULT 1,
            image_url TEXT
        )
    ''')

    # Add image_url column to an existing database if it doesn't exist
    columns = [column['name'] for column in conn.execute(
        'PRAGMA table_info(team_members)'
    ).fetchall()]

    if 'image_url' not in columns:
        conn.execute('ALTER TABLE team_members ADD COLUMN image_url TEXT')

    members = [
        ('Alex Morgan', 'Senior Developer', 1, '/images/man 1.webp'),
        ('Maya Chen', 'UX Designer', 0, '/images/woman 4.jpg'),
        ('Jordan Taylor', 'Project Manager', 1, '/images/man 2.webp'),
        ('Sofia Garcia', 'Marketing Lead', 1, '/images/woman 1.webp'),
        ('Ethan Wilson', 'Backend Developer', 1, '/images/man 3.jpeg'),
        ('Olivia Brown', 'Frontend Developer', 0, '/images/woman 2.avif'),
        ('Noah Davis', 'UI Designer', 1, '/images/man 4.jpg'),
        ('Ava Martinez', 'QA Engineer', 1, '/images/woman 3.jpg')
    ]

    for name, role, available, image_url in members:
        conn.execute('''
            INSERT INTO team_members (name, role, available, image_url)
            SELECT ?, ?, ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM team_members WHERE name = ?
            )
        ''', (name, role, available, image_url, name))

        conn.execute(
            'UPDATE team_members SET image_url = ? WHERE name = ?',
            (image_url, name)
        )

    conn.commit()
    conn.close()


@app.route('/')
def home():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/members', methods=['GET'])
def get_members():
    conn = get_db_connection()

    members = conn.execute(
        'SELECT * FROM team_members'
    ).fetchall()

    conn.close()

    return jsonify([dict(member) for member in members])

@app.route('/api/members/<int:member_id>', methods=['PUT'])
def update_availability(member_id):
    data = request.get_json()

    conn = get_db_connection()

    conn.execute(
        'UPDATE team_members SET available = ? WHERE id = ?',
        (data['available'], member_id)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Availability updated successfully!"
    })


if __name__ == '__main__':
    init_db()
    app.run(debug=True)