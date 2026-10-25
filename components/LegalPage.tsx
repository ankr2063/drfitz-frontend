export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <main className="relative isolate">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-aqua-50/70 to-white" />
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
        <a href="/" className="text-sm font-medium text-leaf-600 hover:text-leaf-700">
          ← Back to home
        </a>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-navy-600">Last updated: {updated}</p>

        <div className="mt-10 space-y-5 leading-relaxed text-navy-700 [&_a]:font-medium [&_a]:text-aqua-600 [&_a]:underline-offset-2 hover:[&_a]:underline [&_h2]:pt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_li]:pl-1 [&_strong]:text-navy-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 marker:[&_ul]:text-leaf-500">
          {children}
        </div>
      </div>
    </main>
  )
}
