import { CreatePetUseCase } from '../domain/use-cases/create-pet.ts';
import { DrizzlePetsRepository } from '../infra/repositories/drizzle-pets-repository.ts';

export function makeCreatePetUseCase() {
  return new CreatePetUseCase(new DrizzlePetsRepository());
}
