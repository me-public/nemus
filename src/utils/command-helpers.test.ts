import { describe, it, expect, vi } from 'vitest';

const confirm = vi.hoisted(() => vi.fn());
vi.mock('./prompt', () => ({ confirm }));
vi.mock('./prompts', () => ({ promptWorkspaceSelection: vi.fn() }));

import { confirmInexactRepos } from './command-helpers';

const match = (input: string, name: string, exact: boolean) => ({ input, repo: { name }, exact });

describe('confirmInexactRepos', () => {
  it('accepts exact names', async () => {
    await expect(confirmInexactRepos([match('api', 'api', true)], true)).resolves.toBeUndefined();
  });

  it('with --yes, fails with a suggestion and never prompts', async () => {
    await expect(confirmInexactRepos([match('other-org/api', 'public-api', false)], true))
      .rejects.toThrow('Repository "other-org/api" not found. Did you mean "public-api"?');
    expect(confirm).not.toHaveBeenCalled();
  });
});
