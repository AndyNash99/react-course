import { type Heroe, type Owner, heroes } from '../data/heroes.data'

export function getHeroesByOwner(owner: Owner): Heroe[] {
    return heroes.filter((h) => h.owner === owner);
}