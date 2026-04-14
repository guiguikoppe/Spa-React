import styles from './Frota.module.css';

const Frota = () => {
  const caminhoes = [
    { id: 1, nome: "Scania R540", categoria: "Pesado", info: "Motor 13L, 540cv. Ideal para longas distâncias e bitrens." },
    { id: 2, nome: "Volvo FH 540", categoria: "Pesado", info: "Referência em segurança e economia de combustível Euro 6." },
    { id: 3, nome: "Mercedes-Benz Accelo", categoria: "Leve", info: "Perfeito para entregas urbanas e agilidade em cidades." },
    { id: 4, nome: "VW Meteor", categoria: "Extra-Pesado", info: "O gigante da Volkswagen para o agronegócio e cargas brutas." },
    { id: 5, nome: "Iveco Daily", categoria: "Semileve", info: "Versatilidade para e-commerce e logística de última milha." },
    { id: 6, nome: "DAF XF 530", categoria: "Pesado", info: "Conforto premium na cabine e robustez para o transporte de grãos." }
  ];

  return (
    <div className={styles.container}>
      <h1>Nossa Frota de Elite</h1>
      <p>Modelos selecionados para máxima performance e baixo custo operacional.</p>
      
      <div className={styles.grid}>
        {caminhoes.map(truck => (
          <div key={truck.id} className={styles.card}>
            <div className={styles.badge}>{truck.categoria}</div>
            <h3>{truck.nome}</h3>
            <p>{truck.info}</p>
            <button className={styles.btnInfo}>Ver Detalhes</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Frota;