import styles from './TruckCard.module.css';

const TruckCard = ({ titulo, descricao }) => {
  return (
    <div className={styles.card}>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </div>
  );
};
export default TruckCard;