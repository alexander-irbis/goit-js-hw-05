import { describe, expect, it } from 'vitest';
import { getUserNames } from '../js/task-1.js';

const users = [
  {
    name: 'Moore Hensley',
    email: 'moorehensley@indexia.com',
    balance: 2811,
  },
  {
    name: 'Sharlene Bush',
    email: 'sharlenebush@tubesys.com',
    balance: 3821,
  },
  {
    name: 'Ross Vazquez',
    email: 'rossvazquez@xinware.com',
    balance: 3793,
  },
  {
    name: 'Elma Head',
    email: 'elmahead@omatom.com',
    balance: 2278,
  },
  {
    name: 'Carey Barr',
    email: 'careybarr@nurali.com',
    balance: 3951,
  },
  {
    name: 'Blackburn Dotson',
    email: 'blackburndotson@furnigeer.com',
    balance: 1498,
  },
  {
    name: 'Sheree Anthony',
    email: 'shereeanthony@kog.com',
    balance: 2764,
  },
];

describe('getUserNames', () => {
  it('returns all user names', () => {
    expect(getUserNames(users)).toEqual([
      'Moore Hensley',
      'Sharlene Bush',
      'Ross Vazquez',
      'Elma Head',
      'Carey Barr',
      'Blackburn Dotson',
      'Sheree Anthony',
    ]);
  });

  it('returns an empty array for an empty users list', () => {
    expect(getUserNames([])).toEqual([]);
  });
});
