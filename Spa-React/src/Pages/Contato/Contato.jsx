import { useState } from 'react';
import styles from './Contato.module.css';

const Contato = () => {
  // Estados para os campos do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  
  // Estado para a mensagem de erro
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação: verifica se algum campo está vazio
    if (nome === '' || email === '' || msg === '') {
      setErro(' 404 Opa! Preencha todos os campos para seguirmos viagem.');
      setSucesso(false);
      return;
    }

    // Se chegar aqui, os dados estão preenchidos
    setErro('');
    setSucesso(true);
    console.log("Dados enviados:", { nome, email, msg });
    
    // Limpar campos após o envio (opcional)
    setNome('');
    setEmail('');
    setMsg('');
  };

  return (
    <div className={styles.container}>
      <h1>Contato</h1>
      <p>Fale com a KoppeCargas</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Exibe a mensagem de erro se o estado 'erro' não estiver vazio */}
        {erro && <p className={styles.errorMsg}>{erro}</p>}
        
        {/* Exibe mensagem de sucesso */}
        {sucesso && <p className={styles.successMsg}> Mensagem enviada com sucesso! Aguarde o retorno.</p>}

        <input 
          type="text" 
          placeholder="Seu Nome" 
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input 
          type="email" 
          placeholder="Seu E-mail" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea 
          placeholder="Sua Mensagem"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        ></textarea>

        <button type="submit">Enviar Orçamento</button>
      </form>
    </div>
  );
};

export default Contato;