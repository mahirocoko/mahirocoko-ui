export function joinClasses(...classes: Array<string | undefined | false>): string {
  return Array.from(
    new Set(
      classes.flatMap((className) => (className ? className.split(/\s+/) : [])).filter(Boolean),
    ),
  ).join(' ')
}
