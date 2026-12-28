CREATE TABLE IF NOT EXISTS tasks(
    _id SERIAL NOT NULL PRIMARY KEY,
    title TEXT NOT NULL CHECK(length(title) >= 5),
    description TEXT NOT NULL CHECK(length(description) > 5),
    is_done BOOLEAN NOT NULL DEFAULT false,
    create_by INTEGER NOT NULL REFERENCES users(_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW()
);