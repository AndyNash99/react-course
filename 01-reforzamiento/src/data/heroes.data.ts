export interface Heroe {
    id: number;
    name: string;
    owner: Owner;
}

export enum Owner {
    marvel = 'Marvel',
    dc = 'DC',
}

export const heroes: Heroe[] = [
    {
        id: 1,
        name: 'Batman',
        owner: Owner.dc,
    },
    {
        id: 2,
        name: 'Spiderman',
        owner: Owner.marvel,
    },
    {
        id: 3,
        name: 'Superman',
        owner: Owner.dc,
    },
    {
        id: 4,
        name: 'Flash',
        owner: Owner.dc,
    },
    {
        id: 5,
        name: 'Wolverine',
        owner: Owner.marvel,
    },
];