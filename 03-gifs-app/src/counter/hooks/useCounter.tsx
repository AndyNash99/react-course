import { useState } from 'react'

export default function useCounterSuper(initialValue: number = 10) {
  const [counter, setCounter] = useState(initialValue);

  const handleAdd = () => {
    setCounter(counter + 1);
  }

  const handleSubtract = () => {
    setCounter((prevState) => prevState - 1);
  }

  const handleReset = () => {
    setCounter(5);
  }

  return {
    // Properties
    counter: counter,

    // Methods / Actions
    handleAdd,
    handleSubtract,
    handleReset,
  }
}
