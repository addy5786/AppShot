import { createClient } from "@/lib/supabase/server"

export default async function TestSupabasePage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Supabase Test</h1>

      <pre className="mt-6 overflow-auto rounded-lg bg-gray-100 p-4 text-sm">
        {JSON.stringify({ data, error }, null, 2)}
      </pre>
    </main>
  )
}