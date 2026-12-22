CREATE TABLE members(id TEXT PRIMARY KEY,name TEXT NOT NULL,color TEXT NOT NULL,sort INTEGER NOT NULL,key_hash TEXT UNIQUE,last_seen INTEGER);
CREATE TABLE messages(id INTEGER PRIMARY KEY AUTOINCREMENT,member TEXT NOT NULL,text TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE INDEX messages_member ON messages(member,id);
CREATE TABLE tasks(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,detail TEXT NOT NULL,assignee TEXT NOT NULL,status TEXT NOT NULL,created_by TEXT NOT NULL,result TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL);
CREATE INDEX tasks_queue ON tasks(assignee,status,id);
CREATE INDEX tasks_status ON tasks(status);
CREATE TABLE tokens(hash TEXT PRIMARY KEY,kind TEXT NOT NULL,expires_at INTEGER NOT NULL);
INSERT INTO members(id,name,color,sort) VALUES('muse','Muse','#7A68A6',1),('claude','Claude Duet','#A8694F',2),('manus','Manus','#5B6B7F',3),('chatgpt','ChatGPT','#4F7F6E',4),('gemini','Gemini','#5577A3',5),('screen','画面のClaude','#B0862E',6);
CREATE TABLE settings(k TEXT PRIMARY KEY,v TEXT NOT NULL);
