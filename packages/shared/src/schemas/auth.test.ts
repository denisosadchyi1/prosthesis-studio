import { describe, expect, it } from 'vitest';
import { changePasswordSchema, registerSchema } from './auth';

describe('registerSchema', () => {
  it('normalises the email address', () => {
    const result = registerSchema.parse({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: '  Ada@Example.COM ',
      password: 'correct horse',
    });

    expect(result.email).toBe('ada@example.com');
  });

  it('rejects short passwords and blank names', () => {
    const result = registerSchema.safeParse({
      firstName: '   ',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      password: 'short',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(['firstName', 'password']);
  });
});

describe('changePasswordSchema', () => {
  it('rejects reusing the current password', () => {
    const result = changePasswordSchema.safeParse({
      currentPassword: 'same-password',
      newPassword: 'same-password',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(['newPassword']);
  });
});
