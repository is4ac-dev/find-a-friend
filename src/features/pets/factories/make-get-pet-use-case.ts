import { GetPetUseCase } from '../domain/use-cases/get-pet.ts';
import { DrizzlePetsRepository } from '../infra/repositories/drizzle-pets-repository.ts';

export function makeGetPetUseCase() {
  return new GetPetUseCase(new DrizzlePetsRepository());
}
