import { useState } from 'react'

import styles from './ItemCounter.module.css'

interface ItemCounterProps {
  quantity?: number;
  itemName: string;
}

export function ItemCounter({ quantity = 1, itemName }: ItemCounterProps) {
  const [count, setCount] = useState(quantity)

  function handleAdd() {
    setCount(count + 1);
  }

  function handleSubtract() {
    if (count > 1) {
      setCount(count - 1);
    }
  }

  return (
    <section className={styles["item-row"]}>
      <span className={styles["item-text"]} style={{
        color: count === 1 ? "red" : "black",
      }}>
        {itemName}
      </span>
      <button onClick={handleSubtract}>-1</button>
      <span>{count}</span>
      <button onClick={handleAdd}>+1</button>
    </section>
  )
}
