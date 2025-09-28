import sqlite3
import json
from datetime import datetime

def init_db():
    conn = sqlite3.connect('dsa_visualizer.db')
    c = conn.cursor()
    
    # Create concepts table
    c.execute('''
        CREATE TABLE IF NOT EXISTS concepts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            definition TEXT NOT NULL,
            example TEXT NOT NULL,
            category TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create operations table for visualization steps
    c.execute('''
        CREATE TABLE IF NOT EXISTS operations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            concept_id INTEGER,
            operation_name TEXT NOT NULL,
            description TEXT NOT NULL,
            visualization_data TEXT NOT NULL,
            step_order INTEGER NOT NULL,
            FOREIGN KEY (concept_id) REFERENCES concepts (id)
        )
    ''')
    
    conn.commit()
    conn.close()

def populate_initial_data():
    conn = sqlite3.connect('dsa_visualizer.db')
    c = conn.cursor()
    
    # Load initial data from JSON
    with open('dsa_data.json', 'r') as f:
        data = json.load(f)
    
    for concept in data['concepts']:
        # Insert concept
        c.execute('''
            INSERT OR REPLACE INTO concepts (name, definition, example, category)
            VALUES (?, ?, ?, ?)
        ''', (concept['name'], concept['definition'], concept['example'], concept['category']))
        
        # Get concept ID
        concept_id = c.lastrowid
        
        # Insert operations
        for i, operation in enumerate(concept.get('operations', [])):
            c.execute('''
                INSERT OR REPLACE INTO operations (concept_id, operation_name, description, visualization_data, step_order)
                VALUES (?, ?, ?, ?, ?)
            ''', (concept_id, operation['name'], operation['description'], 
                  json.dumps(operation['visualization']), i))
    
    conn.commit()
    conn.close()

if __name__ == '__main__':
    init_db()
    populate_initial_data()
    print("Database initialized successfully!")