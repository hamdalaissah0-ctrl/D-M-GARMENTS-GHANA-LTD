"use client"

import { useRef, type Dispatch, type SetStateAction } from "react"
import { toast } from "sonner"
import { uploadOrderReferenceFile, validateFile, type UploadedFile } from "@/lib/supabase/upload"

export function OrderArtwork({ requestKey, files, setFiles, busy, setBusy, disabled }: {
  requestKey: string
  files: UploadedFile[]
  setFiles: Dispatch<SetStateAction<UploadedFile[]>>
  busy: boolean
  setBusy: (value: boolean) => void
  disabled: boolean
}) {
  const locked = useRef(false)
  async function select(input: HTMLInputElement, kind: "logo" | "reference") {
    const incoming = Array.from(input.files ?? [])
    input.value = ""
    if (!incoming.length || disabled || locked.current) return
    if (files.length + incoming.length > 10) { toast.error("Choose up to ten files in total."); return }
    locked.current = true
    setBusy(true)
    try {
      for (const file of incoming) {
        const issue = validateFile(file)
        if (issue) { toast.error(issue); continue }
        try {
          const saved = await uploadOrderReferenceFile(requestKey, file, kind)
          setFiles(current => [...current, saved])
        } catch { toast.error("Could not upload " + file.name + ". Please try again.") }
      }
    } finally { locked.current = false; setBusy(false) }
  }
  return <fieldset disabled={disabled || busy} className="dm-artwork">
    <legend>Logo and reference designs</legend>
    <p>Optional. Add up to 10 files, 15 MB each. JPEG, PNG, WebP, PDF and MP4 are supported.</p>
    <div>{(["logo", "reference"] as const).map(kind => <label key={kind}>
      {kind === "logo" ? "Upload your logo" : "Upload reference designs"}
      <input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4" onChange={e => void select(e.currentTarget, kind)} />
    </label>)}</div>
    {busy && <p role="status">Uploading artwork…</p>}
    {!!files.length && <ul>{files.map(f => <li key={f.storage_path}>
      <span>{f.storage_path.split("/")[2] === "logo" ? "Logo" : "Reference"} · {f.original_filename}</span>
      <button type="button" aria-label={"Remove " + f.original_filename} onClick={() => setFiles(current => current.filter(v => v.storage_path !== f.storage_path))}>Remove</button>
    </li>)}</ul>}
  </fieldset>
}
