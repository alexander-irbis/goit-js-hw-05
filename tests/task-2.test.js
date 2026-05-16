import { describe, expect, it } from 'vitest';
import { getUsersWithFriend } from '../js/task-2.js';

const allUsers = [
  {
    name: 'Moore Hensley',
    friends: ['Sharron Pace'],
  },
  {
    name: 'Sharlene Bush',
    friends: ['Briana Decker', 'Sharron Pace'],
  },
  {
    name: 'Ross Vazquez',
    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
  },
  {
    name: 'Elma Head',
    friends: ['Goldie Gentry', 'Aisha Tran'],
  },
  {
    name: 'Carey Barr',
    friends: ['Jordan Sampson', 'Eddie Strong'],
  },
  {
    name: 'Blackburn Dotson',
    friends: ['Jacklyn Lucas', 'Linda Chapman'],
  },
  {
    name: 'Sheree Anthony',
    friends: ['Goldie Gentry', 'Briana Decker'],
  },
];

describe('getUsersWithFriend', () => {
  it('returns users with Briana Decker as a friend', () => {
    expect(getUsersWithFriend(allUsers, 'Briana Decker')).toEqual([
      {
        name: 'Sharlene Bush',
        friends: ['Briana Decker', 'Sharron Pace'],
      },
      {
        name: 'Sheree Anthony',
        friends: ['Goldie Gentry', 'Briana Decker'],
      },
    ]);
  });

  it('returns users with Goldie Gentry as a friend', () => {
    expect(getUsersWithFriend(allUsers, 'Goldie Gentry')).toEqual([
      {
        name: 'Elma Head',
        friends: ['Goldie Gentry', 'Aisha Tran'],
      },
      {
        name: 'Sheree Anthony',
        friends: ['Goldie Gentry', 'Briana Decker'],
      },
    ]);
  });

  it('returns an empty array when no user has the friend', () => {
    expect(getUsersWithFriend(allUsers, 'Adrian Cross')).toEqual([]);
  });
});
