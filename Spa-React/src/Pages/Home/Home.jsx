import TruckCard from '../../Components/TruckCard/TruckCard';
import styles from './Home.module.css';

const Home = () => {
  return (
    <main className={styles.main}>
      {/* 1. SEÇÃO HERO: O Impacto Inicial */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Desde 2006 no Trecho</span>
          <h1 className={styles.title}>KoppeCargas</h1>
          <h2 className={styles.subtitle}>Logística Pesada e Inteligência em Transportes</h2>
          <p className={styles.description}>
            Conectamos os principais polos produtivos do Brasil com eficiência, segurança e 
            tecnologia de ponta. Na KoppeCargas, sua carga é tratada com a precisão que o mercado exige.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.btnPrimary}>Solicitar Cotação</button>
            <button className={styles.btnSecondary}>Falar com Especialista</button>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO DE DIFERENCIAIS: Cards de Serviço */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <h3 className={styles.sectionLabel}>Nossas Soluções</h3>
          <div className={styles.grid}>
            <TruckCard 
              titulo="Logística FTL (Full Truckload)" 
              descricao="Transporte dedicado para grandes volumes com monitoramento em tempo real e rotas otimizadas por IA para máxima agilidade." 
            />
            <TruckCard 
              titulo="Venda de Seminovos Select" 
              descricao="Nosso estoque passa por uma rigorosa revisão de 150 itens, garantindo que você compre um caminhão pronto para o trabalho imediato." 
            />
            <TruckCard 
              titulo="Gestão de Frota 360" 
              descricao="Assistência técnica 24h, planos de manutenção preventiva e telemetria avançada para reduzir o consumo de combustível em até 15%." 
            />
            <TruckCard 
              titulo="Transporte Específico" 
              descricao="Equipamentos preparados para cargas especiais, excedentes ou que exigem cuidados rigorosos de temperatura e vibração." 
            />
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO INFORMATIVA: Por que a KoppeCargas? */}
      <section className={styles.infoSection}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            <div className={styles.infoText}>
              <h3>Por que somos líderes no setor?</h3>
              <p>
                A KoppeCargas não apenas transporta produtos; nós movemos a economia nacional. 
                Nossa infraestrutura conta com pontos de apoio estratégicos em todas as regiões, 
                garantindo que sua mercadoria nunca fique parada por falta de suporte.
              </p>
              <ul className={styles.list}>
                <li><strong>Tecnologia Euro 6:</strong> Frota atualizada para menor emissão de poluentes.</li>
                <li><strong>Segurança Certificada:</strong> Protocolos rigorosos contra roubos e extravios.</li>
                <li><strong>Equipe Qualificada:</strong> Motoristas treinados nos mais altos padrões de direção defensiva.</li>
              </ul>
            </div>
            
            <div className={styles.statsBox}>
              <div className={styles.statCard}>
                <h4>+5.000</h4>
                <p>Cidades Atendidas</p>
              </div>
              <div className={styles.statCard}>
                <h4>100%</h4>
                <p>Carga Segurada</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;