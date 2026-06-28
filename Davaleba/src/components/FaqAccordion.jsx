import { useState } from 'react';
import styles from './FaqAccordion.module.css';
import worldCupLogo from '../WorldCup.png';

const faqData = [
  { id: 1, question: 'ვის აქვს ყველაზე მეტი გოლი მსოფლიო ჩემპიონატების ისტორიაში?', answer: 'ლიონელ მესი - Lionel Messi (19 გოლი)' },
  { id: 2, question: 'სად ტარდება 2026 წლის მუნდიალი?', answer: 'აშშ, კანადა და მექსიკა (USA, CANADA, MEXICO).' },
  { id: 3, question: 'რამდენი ნაკრები მონაწილეობს?', answer: '48 ნაკრები (ისტორიაში პირველად)' },
  { id: 4, question: 'რომელ ნაკრებს აქვს ყველაზე მეტი მსოფლიო ჩემპიონატი მოგებული?', answer: 'ბრაზილია (5 ტიტული)' },
  { id: 5, question: 'ვინ არის მოქმედი ჩემპიონი?', answer: 'არგენტინა' }
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={styles.card}>
      <div className={styles.topImage}>
        <img src={worldCupLogo} alt="World Cup Logo" className={styles.wcLogo} />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>FAQ</h1>

        <div className={styles.accordionList}>
          {faqData.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className={`${styles.accordionItem} ${isOpen ? styles.active : ''}`}>
                <button className={styles.questionButton} onClick={() => toggleFAQ(item.id)} aria-expanded={isOpen}>
                  <span className={styles.questionText}>{item.question}</span>
                  <span className={styles.arrowIcon} aria-hidden="true">➜</span>
                </button>

                <div className={`${styles.answerWrapper} ${isOpen ? styles.show : ''}`}>
                  <p className={styles.answerText}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
