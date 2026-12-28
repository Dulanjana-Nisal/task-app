CREATE TABLE IF NOT EXISTS users(
    _id SERIAL NOT NULL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email TEXT NOT NULL UNIQUE CHECK(email ~* '^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'),
    password TEXT NOT NULL CHECK(length(password) >= 6),
    created_at TIMESTAMP DEFAULT NOW()
);