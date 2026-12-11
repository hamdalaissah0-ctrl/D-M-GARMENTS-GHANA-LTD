"use client"

import { Button } from "@/components/ui/button"

export default function StaffWorkspaceError({ retry }: { retry: () => void }) {
  return <section role="alert" className="space-y-3 rounded-lg border bg-card p-6">
    <h2 className="font-semibold">This workspace could not load</h2>
    <p className="text-sm text-muted-foreground">Try again to get the latest records.</p>
    <Button onClick={retry}>Try again</Button>
  </section>
}
