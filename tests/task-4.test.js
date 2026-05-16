import { describe, expect, it } from 'vitest';
import { getTotalBalanceByGender } from '../js/task-4.js';

const clients = [
  {
    name: 'Moore Hensley',
    gender: 'male',
    balance: 2811,
  },
  {
    name: 'Sharlene Bush',
    gender: 'female',
    balance: 3821,
  },
  {
    name: 'Ross Vazquez',
    gender: 'male',
    balance: 3793,
  },
  {
    name: 'Elma Head',
    gender: 'female',
    balance: 2278,
  },
  {
    name: 'Carey Barr',
    gender: 'male',
    balance: 3951,
  },
  {
    name: 'Blackburn Dotson',
    gender: 'male',
    balance: 1498,
  },
  {
    name: 'Sheree Anthony',
    gender: 'female',
    balance: 2764,
  },
];

describe('getTotalBalanceByGender', () => {
  it('returns total balance for male users', () => {
    expect(getTotalBalanceByGender(clients, 'male')).toBe(12053);
  });

  it('returns total balance for female users', () => {
    expect(getTotalBalanceByGender(clients, 'female')).toBe(8863);
  });

  it('returns 0 for a gender without users', () => {
    expect(getTotalBalanceByGender(clients, 'unknown')).toBe(0);
  });
});
