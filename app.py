from flask import Flask, render_template, request, jsonify
import sqlite3
import json

app = Flask(__name__)

def get_db_connection():
    conn = sqlite3.connect('dsa_visualizer.db')
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/search')
def search():
    query = request.args.get('q', '')
    conn = get_db_connection()
    
    if query:
        concepts = conn.execute('''
            SELECT * FROM concepts 
            WHERE name LIKE ? OR definition LIKE ? OR category LIKE ?
            ORDER BY name
        ''', (f'%{query}%', f'%{query}%', f'%{query}%')).fetchall()
    else:
        concepts = conn.execute('SELECT * FROM concepts ORDER BY category, name').fetchall()
    
    conn.close()
    return render_template('search.html', concepts=concepts, query=query)

@app.route('/concept/<concept_name>')
def concept(concept_name):
    conn = get_db_connection()
    
    # Debug logging
    print(f"Looking for concept: '{concept_name}'")
    
    # Try exact match
    concept_data = conn.execute('''
        SELECT * FROM concepts WHERE name = ?
    ''', (concept_name,)).fetchone()
    
    # Try case-insensitive match
    if not concept_data:
        concept_data = conn.execute('''
            SELECT * FROM concepts WHERE LOWER(name) = LOWER(?)
        ''', (concept_name,)).fetchone()
    
    # Try with URL-decoding (spaces/underscores)
    if not concept_data:
        decoded_name = concept_name.replace('_', ' ').replace('%20', ' ')
        if decoded_name != concept_name:
            concept_data = conn.execute('''
                SELECT * FROM concepts WHERE LOWER(name) = LOWER(?)
            ''', (decoded_name,)).fetchone()
    
    if not concept_data:
        print(f"Concept '{concept_name}' not found after all attempts")
        
        # Get available concepts for debugging
        all_concepts = conn.execute('SELECT name FROM concepts ORDER BY name').fetchall()
        available_concepts = [c['name'] for c in all_concepts]
        print(f"Available concepts: {available_concepts}")
        
        conn.close()
        return render_template('404.html', concept_name=concept_name, available_concepts=available_concepts), 404
    
    # Fetch operations
    operations = conn.execute('''
        SELECT * FROM operations 
        WHERE concept_id = ? 
        ORDER BY step_order
    ''', (concept_data['id'],)).fetchall()
    
    conn.close()
    
    # Parse visualization data
    operations_list = []
    for op in operations:
        op_dict = dict(op)
        op_dict['visualization_data'] = json.loads(op_dict['visualization_data'])
        operations_list.append(op_dict)
    
    return render_template('concept.html',
                           concept=dict(concept_data),
                           operations=operations_list)

@app.route('/api/concepts')
def api_concepts():
    conn = get_db_connection()
    concepts = conn.execute('SELECT name, category FROM concepts ORDER BY category, name').fetchall()
    conn.close()
    return jsonify([dict(concept) for concept in concepts])

@app.route('/api/concept/<concept_name>')
def api_concept(concept_name):
    conn = get_db_connection()
    
    concept_data = conn.execute('''
        SELECT * FROM concepts WHERE name = ?
    ''', (concept_name,)).fetchone()
    
    if not concept_data:
        conn.close()
        return jsonify({'error': 'Concept not found'}), 404
    
    operations = conn.execute('''
        SELECT * FROM operations 
        WHERE concept_id = ? 
        ORDER BY step_order
    ''', (concept_data['id'],)).fetchall()
    
    conn.close()
    
    concept_dict = dict(concept_data)
    operations_list = []
    for op in operations:
        op_dict = dict(op)
        op_dict['visualization_data'] = json.loads(op_dict['visualization_data'])
        operations_list.append(op_dict)
    
    concept_dict['operations'] = operations_list
    return jsonify(concept_dict)

@app.route('/debug/concepts')
def debug_concepts():
    conn = get_db_connection()
    concepts = conn.execute('SELECT name, category FROM concepts ORDER BY name').fetchall()
    conn.close()
    
    concept_list = [dict(concept) for concept in concepts]
    return jsonify({
        'concepts': concept_list,
        'count': len(concept_list)
    })

if __name__ == '__main__':
    app.run(debug=True)
