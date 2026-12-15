import { app } from '#root/app.ts';
import { createOrgWithPassword } from '../../auth/utils/create-org-with-password.ts';
import { makeAuthenticateOrgBody } from '../../auth/utils/make-authenticate-org-body.ts';

export async function authenticateOrg() {
  const org = await createOrgWithPassword();

  const response = await app.inject({
    method: 'POST',
    url: '/sessions',
    payload: makeAuthenticateOrgBody(),
  });

  return { org, token: response.json().token as string };
}
