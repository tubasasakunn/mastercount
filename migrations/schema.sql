-- Create user_info table
CREATE TABLE user_info (
  userId TEXT PRIMARY KEY,
  name TEXT,
  count INTEGER DEFAULT 0
);

-- Create link table
CREATE TABLE link (
  userId TEXT,
  count INTEGER,
  link TEXT,
  PRIMARY KEY (userId, count)
);