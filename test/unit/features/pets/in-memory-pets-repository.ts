import type { Pet } from '#features/pets/domain/entities/pet.ts';
import type { FindManyPetsByLocationFilters } from '#features/pets/domain/repositories/pets-repository.ts';
import { InMemoryOrgsRepository } from '../orgs/in-memory-orgs-repository.ts';

export class InMemoryPetsRepository {
  items: Pet[] = [];

  constructor(private readonly orgsRepository = new InMemoryOrgsRepository()) {}

  async create(pet: Pet) {
    this.items.push(pet);

    return pet;
  }

  async findDetailsById(id: string) {
    const pet = this.items.find((item) => item.id === id);
    const org = this.orgsRepository.items.find((item) => item.id === pet?.orgId);

    if (!pet || !org) {
      return null;
    }

    return { ...pet, orgWhatsapp: org.whatsapp };
  }

  async findManyByLocation({ state, city, age, size }: FindManyPetsByLocationFilters) {
    const orgIds = this.orgsRepository.items
      .filter((org) => org.state === state && org.city === city)
      .map((org) => org.id);

    return this.items.filter(
      (pet) =>
        orgIds.includes(pet.orgId) &&
        (age === undefined || pet.age === age) &&
        (size === undefined || pet.size === size),
    );
  }
}
