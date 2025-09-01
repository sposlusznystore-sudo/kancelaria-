import Card from '../components/Card';
export default function Page(){
  return (<main style={{padding:'60px 20px',maxWidth:800,margin:'0 auto'}}>
    <Card title="Oferta">
      <ul style={{listStyle:'disc',marginLeft:20}}>
        <li>Prawo cywilne – umowy, odszkodowania, spadki</li>
        <li>Prawo rodzinne – rozwody, alimenty, opieka nad dziećmi</li>
        <li>Prawo gospodarcze – obsługa spółek, kontrakty, windykacja</li>
        <li>Prawo administracyjne – postępowania przed urzędami, odwołania</li>
        <li>Prawo pracy – spory z pracodawcą, wypowiedzenia</li>
      </ul>
    </Card>
  </main>);
}