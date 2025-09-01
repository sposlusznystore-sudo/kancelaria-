export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body style={{ margin:0, fontFamily:'system-ui, sans-serif', background:'#fff', color:'#111827' }}>
        {children}
      </body>
    </html>
  )
}
