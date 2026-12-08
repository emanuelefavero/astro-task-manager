// Joins classNames and removes falsy values: cx('a', true && 'b') === 'a b'
export const cx = (...classes: (string | boolean | undefined | null)[]) =>
  classes.filter(Boolean).join(' ');
