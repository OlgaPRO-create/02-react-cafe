
import type { VoteType } from "../../types/votes";
import css from "./VoteOptions.module.css";

interface VoteOptionsProps {
  //  onVote – функція, яка викликається при кліку на одну з кнопок голосування;
  onVote: (value: VoteType) => void;
  // onReset – функція, що викликається при кліку на кнопку Reset і відповідає за скидання голосів;
  onReset: () => void;
  // canReset – булеве значення, яке визначає, чи потрібно показувати кнопку Reset.
  canReset: boolean;
}
export default function VoteOptions({
  onVote,
  onReset,
  canReset,
}: VoteOptionsProps) {
  return (
    <div className={css.container}>
      <button className={css.button} onClick={() => onVote("good")}>
        Good
      </button>
      <button className={css.button} onClick={() => onVote("neutral")}>
        Neutral
      </button>
      <button className={css.button} onClick={() => onVote("bad")}>
        Bad
      </button>
      {canReset && (
        <button className={`${css.button} ${css.reset}`} onClick={onReset}>
        Reset
      </button>
      ) }
    </div>
  );
}
