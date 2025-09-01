import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <header style={{padding:'20px 40px',borderBottom:'1px solid #e5e7eb',display:'flex',justifyContent:'space-between',alignItems:'center',background:'#0f172a',color:'#fff'}}>
        <div style={{fontWeight:700,fontSize:18}}>Radca prawny Jarosław Posłuszny</div>
        <nav style={{display:'flex',gap:24,fontSize:15}}>
          <Link href="/" style={{color:'#fff'}}>Strona główna</Link>
          <Link href="/o-mnie" style={{color:'#fff'}}>O mnie</Link>
          <Link href="/oferta" style={{color:'#fff'}}>Oferta</Link>
          <Link href="/cennik" style={{color:'#fff'}}>Cennik</Link>
          <Link href="/kontakt" style={{color:'#fff'}}>Kontakt</Link>
        </nav>
      </header>

      <section style={{padding:'80px 20px',textAlign:'center',background:'#0f172a',color:'#fff'}}>
        <h1 style={{fontSize:40,fontWeight:800,marginBottom:20}}>Profesjonalna pomoc prawna – blisko Ciebie</h1>
        <p style={{fontSize:20,marginBottom:32}}>Kancelaria radcy prawnego w Dębicy</p>
        <Link href="/kontakt" style={{padding:'14px 28px',background:'#d4af37',color:'#111827',borderRadius:8,fontWeight:600,fontSize:16}}>Skontaktuj się</Link>
      </section>

      <footer style={{marginTop:60,padding:'20px',textAlign:'center',background:'#0f172a',color:'#d4af37',fontSize:14}}>
        © {new Date().getFullYear()} Radca prawny Jarosław Posłuszny
      </footer>
    </main>
  );
}
