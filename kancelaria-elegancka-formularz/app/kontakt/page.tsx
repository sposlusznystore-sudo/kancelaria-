'use client';
import { useState } from 'react';
import Card from '../components/Card';

export default function Page(){
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:'',email:'',message:''});

  function handleChange(e){
    setForm({...form,[e.target.name]:e.target.value});
  }

  function handleSubmit(e){
    e.preventDefault();
    if(form.name && form.email && form.message){
      setSent(true);
      setForm({name:'',email:'',message:''});
    }
  }

  return (<main style={{padding:'60px 20px',maxWidth:800,margin:'0 auto'}}>
    <Card title="Kontakt">
      {sent ? <p style={{color:'green'}}>Dziękuję za wiadomość! Skontaktuję się z Tobą wkrótce.</p> : (
        <form onSubmit={handleSubmit} style={{display:'grid',gap:12}}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Imię i nazwisko" required style={{padding:10,borderRadius:8,border:'1px solid #ccc'}}/>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Adres e-mail" required style={{padding:10,borderRadius:8,border:'1px solid #ccc'}}/>
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Treść wiadomości" required style={{padding:10,borderRadius:8,border:'1px solid #ccc',minHeight:120}}/>
          <button type="submit" style={{padding:'12px',background:'#0f172a',color:'#fff',borderRadius:8,fontWeight:600}}>Wyślij</button>
        </form>
      )}
      <div style={{marginTop:20}}>
        <p><strong>Adres:</strong> Kraszewskiego 22, Dębica</p>
        <p><strong>Email:</strong> <a href="mailto:jposluszny@poczta.onet.pl">jposluszny@poczta.onet.pl</a></p>
        <p><strong>Telefon:</strong> <a href="tel:605888164">605 888 164</a></p>
      </div>
    </Card>
  </main>);
}