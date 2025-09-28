import styles from './Header.module.css';

const Header = () => {
    return (
        <div className={styles.container}>
             <h1>
                Inventory Management 
             </h1>
             <ul>
                <li>Dashboard</li> 
                <li>Devices</li>
                <li>Warranty</li>
                <li>Lifecycle</li>
             </ul> 
        </div>
    );
}

export default Header;
