-- Create user_info table
CREATE TABLE user_info (
  userId TEXT PRIMARY KEY,
  name TEXT,
  count INTEGER DEFAULT 0
);

-- Create link table
DROP TABLE IF EXISTS link;
CREATE TABLE link (
  userId TEXT,
  count INTEGER,
  link TEXT,
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (userId, count)
);