export function makeCreatePetBody(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Rex',
    about: 'Friendly and playful.',
    age: 'ADULT',
    size: 'MEDIUM',
    ...overrides,
  };
}
