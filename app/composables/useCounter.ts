// 카운터 상태 관리 composable 예시
export const useCounter = (initialValue = 0) => {
  const count = useState<number>('counter', () => initialValue)

  const increment = () => {
    count.value += 1
  }
  const decrement = () => {
    count.value -= 1
  }
  const reset = () => {
    count.value = initialValue
  }

  return { count, increment, decrement, reset }
}
