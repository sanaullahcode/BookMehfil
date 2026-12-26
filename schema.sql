CREATE TABLE entries(id TEXT PRIMARY KEY, owner TEXT NOT NULL, kind TEXT NOT NULL, data TEXT NOT NULL, state TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE visits(visitor TEXT PRIMARY KEY, views INTEGER NOT NULL, seen INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX by_owner ON entries(owner,kind);
