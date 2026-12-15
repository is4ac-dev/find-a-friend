import type {
  FindManyPetsByLocationFilters,
  PetsRepository,
} from '../repositories/pets-repository.ts';

export type SearchPetsInput = FindManyPetsByLocationFilters;

export class SearchPetsUseCase {
  constructor(private readonly petsRepository: PetsRepository) {}

  async execute(input: SearchPetsInput) {
    const pets = await this.petsRepository.findManyByLocation(input);

    return { pets };
  }
}
