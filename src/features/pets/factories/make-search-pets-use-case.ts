import { SearchPetsUseCase } from '../domain/use-cases/search-pets.ts';
import { DrizzlePetsRepository } from '../infra/repositories/drizzle-pets-repository.ts';

export function makeSearchPetsUseCase() {
  return new SearchPetsUseCase(new DrizzlePetsRepository());
}
