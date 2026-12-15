export type PetAge = 'PUPPY' | 'ADULT' | 'SENIOR';

export type PetSize = 'SMALL' | 'MEDIUM' | 'LARGE';

export type Pet = {
  id: string;
  orgId: string;
  name: string;
  about: string;
  age: PetAge;
  size: PetSize;
  createdAt?: Date | undefined;
};

export type PetDetails = Pet & { orgWhatsapp: string };
