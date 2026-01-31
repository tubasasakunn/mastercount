-- プッシュメッセージ送信用のテーブル
CREATE TABLE push_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId TEXT NOT NULL,
  sendTime TEXT NOT NULL, -- yyyymmddhhmm形式
  message TEXT NOT NULL,
  sentFlag INTEGER DEFAULT 0, -- 0: 未送信, 1: 送信済み
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- インデックスの作成（検索性能向上のため）
CREATE INDEX idx_push_messages_sendtime ON push_messages(sendTime, sentFlag);
CREATE INDEX idx_push_messages_userid ON push_messages(userId);