import { hash } from 'bcrypt';
import { createOrg } from '#test/factories/org.ts';

export async function createOrgWithPassword(password = 'secret-123', email = 'maria@example.com') {
  return createOrg({ email, password: await hash(password, 4) });
}
