from flask import Flask, render_template, request, redirect, url_for, session, flash
import mysql.connector
import os

app = Flask(__name__)
app.secret_key = 'your_secret_key'  # for session security

# ---------------- DATABASE CONNECTION FUNCTION ---------------- #

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",               # ----> your MySQL username
        password="06ajAJ@@",               # ----> ENTER PASSWORD IF SET
        database="myproject"       # ----> Your DB name
    )


# ---------------- TABLE SETUP (RUN ONCE) ---------------- #

def setup_database():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create users table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100),
            password VARCHAR(100)
        )
    """)

    # Create contest registration table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contest_registrations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100),
            email VARCHAR(100),
            contest_name VARCHAR(100),
            UNIQUE (email, contest_name)
        )
    """)

    conn.commit()
    conn.close()

# Run DB setup at server start
setup_database()


# ---------------- ROUTES ---------------- #

@app.route('/')
def home():
    return render_template('findifylogin.html')


# Login Route
@app.route('/login', methods=['POST'])

def login():
    username = request.form['username']
    password = request.form['password']

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE username=%s AND password=%s", (username, password))
    user = cursor.fetchone()
    conn.close()

    if user:
        session['username'] = username
        return redirect(url_for('dashboard'))
    else:
        return render_template('findifylogin.html', error="Invalid username or password")


@app.route('/dashboard')
def dashboard():
    if 'username' not in session:
        return redirect('/')
    return render_template('miniProject.html', user=session['username'])

# Signup Page
@app.route('/signup')
def signup():
    return render_template('signup.html')


# Signup Backend
# Signup Backend
@app.route('/signup', methods=['POST'])
def signup_post():
    username = request.form['username']
    password = request.form['password']

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE username=%s", (username,))
    existing = cursor.fetchone()

    if existing:
        conn.close()
        return render_template('signup.html', error="Username already exists")

    cursor.execute("INSERT INTO users (username, password) VALUES (%s, %s)", (username, password))
    conn.commit()
    conn.close()

    # Auto login after signup
    session['username'] = username
    return redirect(url_for('dashboard'))




# Contest Registration Backend
@app.route('/register_contest', methods=['POST'])
def register_contest():
    name = request.form['name']
    email = request.form['email']
    contest = request.form['contest_name']

    conn = get_db_connection()   # MySQL connection
    cursor = conn.cursor()

    # Check if already registered
    cursor.execute("SELECT * FROM contest_registrations WHERE email=%s AND contest=%s", (email, contest))
    exists = cursor.fetchone()

    if exists:
        conn.close()
        return render_template('miniProject.html', error="⚠ You already registered for this contest!")

    # Insert new entry
    cursor.execute(
        "INSERT INTO contest_registrations (name, email, contest) VALUES (%s, %s, %s)",
        (name, email, contest)
    )
    conn.commit()
    conn.close()

    return render_template('miniProject.html', success="🎉 Registration Successful!")



if __name__ == '__main__':
    app.run(debug=True)





