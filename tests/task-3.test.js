import { describe, expect, it } from 'vitest';
import { sortByDescendingFriendCount } from '../js/task-3.js';

const users = [
  {
    name: 'Moore Hensley',
    friends: ['Sharron Pace'],
    gender: 'male',
  },
  {
    name: 'Sharlene Bush',
    friends: ['Briana Decker', 'Sharron Pace'],
    gender: 'female',
  },
  {
    name: 'Ross Vazquez',
    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
    gender: 'male',
  },
  {
    name: 'Elma Head',
    friends: ['Goldie Gentry', 'Aisha Tran'],
    gender: 'female',
  },
  {
    name: 'Carey Barr',
    friends: ['Jordan Sampson', 'Eddie Strong'],
    gender: 'male',
  },
  {
    name: 'Blackburn Dotson',
    friends: ['Jacklyn Lucas', 'Linda Chapman'],
    gender: 'male',
  },
  {
    name: 'Sheree Anthony',
    friends: ['Goldie Gentry', 'Briana Decker'],
    gender: 'female',
  },
];

describe('sortByDescendingFriendCount', () => {
  it('returns users sorted by descending friend count', () => {
    expect(sortByDescendingFriendCount(users)).toEqual([
      {
        name: 'Ross Vazquez',
        friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
        gender: 'male',
      },
      {
        name: 'Sharlene Bush',
        friends: ['Briana Decker', 'Sharron Pace'],
        gender: 'female',
      },
      {
        name: 'Elma Head',
        friends: ['Goldie Gentry', 'Aisha Tran'],
        gender: 'female',
      },
      {
        name: 'Carey Barr',
        friends: ['Jordan Sampson', 'Eddie Strong'],
        gender: 'male',
      },
      {
        name: 'Blackburn Dotson',
        friends: ['Jacklyn Lucas', 'Linda Chapman'],
        gender: 'male',
      },
      {
        name: 'Sheree Anthony',
        friends: ['Goldie Gentry', 'Briana Decker'],
        gender: 'female',
      },
      {
        name: 'Moore Hensley',
        friends: ['Sharron Pace'],
        gender: 'male',
      },
    ]);
  });

  it('does not mutate the original users array', () => {
    const originalOrder = users.map((user) => user.name);

    sortByDescendingFriendCount(users);

    expect(users.map((user) => user.name)).toEqual(originalOrder);
  });
});
