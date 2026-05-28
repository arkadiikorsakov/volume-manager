const NAME_PATTERN = /^[a-zA-Z0-9-]+$/

export function isNameFormatValid(name: string): boolean {
  return NAME_PATTERN.test(name)
}

export function getNameFormatError(name: string): string | null {
  if (!name.trim()) {
    return 'Имя обязательно'
  }
  if (!isNameFormatValid(name)) {
    return 'Только латиница, цифры и дефис'
  }
  return null
}
