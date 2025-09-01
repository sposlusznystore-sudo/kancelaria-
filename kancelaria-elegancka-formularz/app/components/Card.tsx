export default function Card({ title, children }) {
  return (
    <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:12,boxShadow:'0 4px 12px rgba(0,0,0,0.08)',padding:'24px',marginBottom:'20px'}}>
      <h2 style={{fontSize:22,fontWeight:700,marginBottom:12}}>{title}</h2>
      <div style={{fontSize:16,lineHeight:1.6,color:'#374151'}}>{children}</div>
    </div>
  );
}
