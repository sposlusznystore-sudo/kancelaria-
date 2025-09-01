import Card from '../components/Card';
export default function Page(){
  return (<main style={{padding:'60px 20px',maxWidth:800,margin:'0 auto'}}>
    <Card title="Cennik">
      <p>Wynagrodzenie ustalane jest indywidualnie w zależności od rodzaju sprawy. Możliwe formy:</p>
      <ul style={{listStyle:'disc',marginLeft:20}}>
        <li>Stawka godzinowa</li>
        <li>Ryczałt miesięczny dla firm</li>
        <li>Wynagrodzenie za prowadzenie sprawy</li>
      </ul>
    </Card>
  </main>);
}