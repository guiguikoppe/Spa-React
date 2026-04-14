import styles from './Sobre.module.css';

const Sobre = () => {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>Sobre a KoppeCargas</h1>
        <p>Mais que uma transportadora, somos o motor que impulsiona o desenvolvimento.</p>
      </section>

      <div className={styles.content}>
        <div className={styles.textBlock}>
          <h2>Nossa História</h2>
          <p>Nascida no coração das estradas brasileiras, a Rota Gigante começou com apenas um caminhão e um sonho. Hoje, gerenciamos uma das frotas mais modernas do país, unindo a tradição do "pé na estrada" com a tecnologia de ponta da telemetria satelital.</p>
        </div>

        <div className={styles.mvvGrid}>
          <div className={styles.mvvCard}>
            <h3>Missão</h3>
            <p>Garantir que cada carga chegue ao destino com segurança, pontualidade e sustentabilidade.</p>
          </div>
          <div className={styles.mvvCard}>
            <h3>Visão</h3>
            <p>Ser a maior referência em logística pesada da América Latina até 2030.</p>
          </div>
          <div className={styles.mvvCard}>
            <h3>Valores</h3>
            <p>Segurança absoluta, resiliência no asfalto e respeito total ao caminhoneiro.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sobre;