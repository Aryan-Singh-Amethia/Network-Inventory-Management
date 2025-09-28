import styles from './Table.module.css';
import data from '../../data/data.json';

const Table = () => {
    return (
        <div className={styles.container}>
        <h2>Recent Activity</h2>
        <table className={styles.table_cont}>
          <thead>
            <tr>
            <td>Action</td>
            <td>Device ID</td>
            <td>Timestamp</td>
            <td>Details</td>
            </tr>
         </thead>
         <tbody>
            {data.data.map((entry) => (
                <tr key={entry.id}>
                   <td>
                    {entry.action}
                   </td>
                   <td>
                    {entry.id}
                   </td>
                   <td>
                    {entry.timestamp}
                   </td>
                   <td>
                    {entry.detail}
                   </td>
                </tr>
            ))}
         </tbody>
        </table>    
        </div>
    );
}

export default Table;