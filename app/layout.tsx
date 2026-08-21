import "./globals.css"

export const metadata = {
  title: "AI Cover Letter Generator",
  description: "Generate professional cover letters instantly with AI",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}