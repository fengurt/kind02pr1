import { openDatabase, resolveDbPath, runMigrations } from './db.js'

const db = openDatabase(resolveDbPath())
runMigrations(db)
console.log('Migrations applied:', resolveDbPath())
db.close?.()
