export function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Puts a wrongly answered question back into the queue a few questions later
 * (random gap of `min`–`max` questions). If fewer questions are left, it goes to the end.
 */
export function requeue(queue, pos, id, min = 3, max = 5) {
  const gap = min + Math.floor(Math.random() * (max - min + 1));
  const at = Math.min(pos + 1 + gap, queue.length);
  const next = queue.slice();
  next.splice(at, 0, id);
  return next;
}

/** Returns options as [{ text, correct }] in display order. */
export function displayOptions(question) {
  const opts = question.options.map((text, i) => ({ text, correct: i === question.answer }));
  return question.fixedOrder ? opts : shuffle(opts);
}
