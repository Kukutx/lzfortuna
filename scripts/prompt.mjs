// Questions for the setup wizards. Answers come from the terminal or, one per
// line, from a file or another program (npm run folio -- setup < answers.txt),
// so a site can also be set up by a script.
import { createInterface } from "node:readline";
import process, { stdin, stdout } from "node:process";

/** The wizards save only after the last answer, so stopping changes nothing. */
function endOfAnswers() {
  console.error(
    "\nThe answers ended before the last question; nothing was changed. Give one line per question (an empty line keeps the shown value).",
  );
  process.exit(1);
}

export function createPrompt({
  input = stdin,
  output = stdout,
  onEnd = endOfAnswers,
} = {}) {
  const terminal = Boolean(input.isTTY && output.isTTY);
  const rl = createInterface({ input, output, terminal });
  // The iterator queues lines that arrive before they are asked for; the
  // promise-based question() drops them when the answers are piped, and a
  // file of answers may be read to its end before the first question.
  const lines = rl[Symbol.asyncIterator]();
  return {
    async question(label) {
      if (terminal) {
        rl.setPrompt(label);
        rl.prompt();
      } else output.write(label);
      const { value, done } = await lines.next();
      if (done) return onEnd();
      if (!terminal) output.write("\n");
      return value;
    },
    close() {
      rl.close();
    },
  };
}
