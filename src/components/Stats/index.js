import styles from './Stats.module.css';

const Stats = () => {
    return (
        <div className={styles.container}>
            <div className={styles.text_cont}>
            <h2>Welcome , Admin</h2>
            <h3>Here are the latest insights on your network inventory</h3> 
            </div> 
            <div className={styles.box_cont}>
             <Box
               text={"Total Devices"}
               number={4}
               bgColor={"skyblue"}
             />
             <Box
               text={"Under Maintenance"}
               number={2}
               bgColor={"gold"}
             />
             <Box
               text={"Warranty Expiring soon"}
               number={2}
               bgColor={"red"}
             /> 
            </div>
        </div>
    );
}

const Box = (props) => {
   const {text , number , bgColor} = props;
   return (
    <div className={styles.box} style={{
        backgroundColor: bgColor
    }}>
        <h4>{text}</h4>
        <p>{number}</p>
    </div> 
   );
}

export default Stats;
