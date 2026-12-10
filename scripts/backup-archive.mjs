import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "node:crypto"
import { gzipSync, gunzipSync } from "node:zlib"

export function sealBackup(data, secret) {
  const salt = randomBytes(16)
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", scryptSync(secret, salt, 32), iv)
  const encrypted = Buffer.concat([cipher.update(gzipSync(data)), cipher.final()])
  return Buffer.concat([Buffer.from("DMBA01"), salt, iv, cipher.getAuthTag(), encrypted])
}

export function openBackup(archive, secret) {
  if (archive.length < 51 || archive.toString("ascii", 0, 6) !== "DMBA01") {
    throw new Error("Unrecognized backup archive")
  }
  const key = scryptSync(secret, archive.subarray(6, 22), 32)
  const decipher = createDecipheriv("aes-256-gcm", key, archive.subarray(22, 34))
  decipher.setAuthTag(archive.subarray(34, 50))
  return gunzipSync(Buffer.concat([decipher.update(archive.subarray(50)), decipher.final()]))
}
