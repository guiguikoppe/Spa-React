import styles from './Equipe.module.css';

const Equipe = () => {
  const time = [
    { id: 1, nome: "João Estradeiro", cargo: "CEO & Fundador", bio: "30 anos de trecho, especialista em rotas internacionais." },
    { id: 2, nome: "Maria Mecânica", cargo: "Dir. Técnica", bio: "Engenheira de motores, mestre em sistemas de pós-tratamento." },
    { id: 3, nome: "Carlos Carga", cargo: "Gerente Comercial", bio: "Especialista em contratos logísticos e expansão de frotas." },
    { id: 4, nome: "Ana Logística", cargo: "Coord. de Operações", bio: "Especialista em rastreamento e otimização de tempo de entrega." },
    { id: 5, nome: "Roberto Revisão", cargo: "Chefe de Oficina", bio: "Especialista em eletrônica embarcada e diagnósticos diesel." },
    { id: 6, nome: "Sandra Comercial", cargo: "Atendimento VIP", bio: "Focada no suporte 24h e pós-venda para grandes transportadoras." }
  ];

  return (
    <div className={styles.container}>
      <h1>Especialistas KoppeCargas</h1>
      <div className={styles.grid}>
        {time.map(p => (
          <div key={p.id} className={styles.membroCard}>
            <h3>{p.nome}</h3>
            <span className={styles.cargo}>{p.cargo}</span>
            <p>{p.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Equipe;