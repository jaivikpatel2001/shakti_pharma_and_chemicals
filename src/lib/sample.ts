/**
 * Marks a value that was made up so the site can be reviewed before the company sends its own.
 * To replace one, write the real value and take the word sample() away: sample("1998") becomes "1996".
 * `npm run check:content` lists everything that is still marked.
 */
export const sample = <T,>(value: T) => value;
