// Pipe the generated SQL into psql -X -v ON_ERROR_STOP=1 against a migrated
// recovery database. SQL contains archive data. Keep it out of logs and Git.
import { readFile } from "node:fs/promises"
import { openBackup } from "./backup-archive.mjs"
import { TABLES } from "./backup-tables.mjs"

const secret = process.env.DM_BACKUP_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
if (!process.argv[2] || !secret) throw new Error("Provide the archive path and its capture key")
const input = openBackup(await readFile(process.argv[2]), secret)
const archive = JSON.parse(input)
if (archive.format !== 1 || !archive.tables || Object.keys(archive.tables).length !== TABLES.length ||
    !TABLES.every(table => Array.isArray(archive.tables[table]))) {
  throw new Error("Archive has an incomplete or unsupported table manifest")
}
const verify = await readFile(new URL("./verify-restored-records.sql", import.meta.url), "utf8")
// Only base64 characters are interpolated. Archive strings never become SQL.
process.stdout.write(`begin;
create temporary table dm_archive (data jsonb not null) on commit drop;
insert into pg_temp.dm_archive values
(convert_from(decode('${input.toString("base64")}', 'base64'), 'UTF8')::jsonb);
${verify}
rollback;
`)
