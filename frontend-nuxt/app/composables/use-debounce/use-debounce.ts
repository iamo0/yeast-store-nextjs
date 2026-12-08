import { ref } from "vue";

export default function useDebounce<Params extends unknown[]>(
  callback: (...args: Params) => void, 
  duration: number
) {
  const timerID = ref();
  return function(...args: Params) {
    clearTimeout(timerID.value);
    timerID.value = setTimeout(() => callback(...args), duration);
  }
}
