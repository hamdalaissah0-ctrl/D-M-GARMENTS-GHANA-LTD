// Weekly data backup for the free-tier Supabase project. Schema is already
// version-controlled via supabase/migrations/*.sql — this captures row data
// through paginated REST reads and writes an encrypted archive (works in a runner
// with just the project URL + service-role key). See docs/DECISIONS.md.
//
// Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/backup-data.mjs

import { sealBackup, openBackup } from "./backup-archive.mjs"
import { mkdir, writeFile, readdir, rename, rm } from "node:fs/promises"
import path from "node:path"

const SUPABASE_URL = process.env.SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set")
  process.exit(1)
}

// Business data worth restoring from. Deliberately excludes tables that are
// pure operational noise and regenerate themselves (rate_limit_events,
// audit_logs and notification_events) to keep backups small
// and focused on what you'd actually need to recover.
const TABLES = [
  "company_profile",
  "site_settings",
  "customers",
  "customer_contacts",
  "categories",
  "category_images",
  "products",
  "product_images",
  "product_options",
  "product_features",
  "services",
  "industries",
  "orders",
  "order_items",
  "order_files",
  "order_notes",
  "order_assignments",
  "order_status_history",
  "quotes",
  "quote_items",
  "communications",
  "pages",
  "faqs",
  "testimonials",
  "portfolio_projects",
  "portfolio_images",
  "portfolio_videos",
  "blog_posts",
  "seo_pages",
  "redirects",
  "contact_submissions",
  "profiles",
]

const KEEP_LAST_N_BACKUPS = 8 // ~2 months of weekly snapshots

async function fetchAllRows(table) {
  const rows = []
  const pageSize = 500
  const key = table === "site_settings" ? "key" : "id"
  while (true) {
    const url = new URL("/rest/v1/" + table, SUPABASE_URL)
    url.searchParams.set("select", "*")
    url.searchParams.set("order", key + ".asc")
    url.searchParams.set("limit", String(pageSize))
    if (rows.length) url.searchParams.set(key, "gt." + rows.at(-1)[key])
    const res = await fetch(url, { headers: {
      apikey: SERVICE_ROLE_KEY, Authorization: "Bearer " + SERVICE_ROLE_KEY,
    } })
    if (!res.ok) throw new Error("Backup read failed for " + table + " (" + res.status + ")")
    const batch = await res.json()
    if (!batch.length) return rows
    rows.push(...batch)
  }
}

async function pruneOldBackups(backupsRoot) {
  const entries = await readdir(backupsRoot, { withFileTypes: true }).catch(() => [])
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort()
  const toRemove = dirs.slice(0, Math.max(0, dirs.length - KEEP_LAST_N_BACKUPS))
  for (const dir of toRemove) {
    await rm(path.join(backupsRoot, dir), { recursive: true, force: true })
    console.log(`Pruned old backup: ${dir}`)
  }
}

async function main() {
  const timestamp = new Date().toISOString().slice(0, 10)
  const backupsRoot = path.resolve("backups")
  const outDir = path.join(backupsRoot, timestamp)
  await mkdir(outDir, { recursive: true })

  const tables = {}
  let totalRows = 0
  for (const table of TABLES) {
    const rows = await fetchAllRows(table)
    tables[table] = rows
    totalRows += rows.length
    console.log(table + ": " + rows.length + " rows")
  }
  const payload = Buffer.from(JSON.stringify({ format: 1, capturedAt: new Date().toISOString(), tables }))
  const secret = process.env.DM_BACKUP_KEY || SERVICE_ROLE_KEY
  const archive = sealBackup(payload, secret)
  if (!openBackup(archive, secret).equals(payload)) throw new Error("Backup recovery check failed")
  const tempFile = path.join(outDir, "records.tmp")
  await writeFile(tempFile, archive, { mode: 0o600 })
  await rename(tempFile, path.join(outDir, "records.dmbackup"))
  await pruneOldBackups(backupsRoot)
  console.log(`Backup complete: ${timestamp} (${totalRows} total rows across ${TABLES.length} tables)`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
