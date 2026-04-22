// import  styles from './Card.module.css';

// export default function Card() {
//     return (
//         <div className={styles.card}>
//             <h3>Card Title</h3> 
//             <p>This is a card component with some sample content.</p>
//         </div>
//     );
// }

import styles from './Card.module.css';

export default function Card({ title, desc, icon: Icon }) {
  return (
    <div className={styles.card}>
      
      {/* <div className={styles.icon}>
        <Icon />
      </div> */}

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.content}>{desc}</p>

      <button className={styles.button}>
        Learn More →
      </button>
    </div>
  );
}