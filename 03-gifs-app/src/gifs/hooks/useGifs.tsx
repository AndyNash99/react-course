import { useRef, useState } from 'react'
import type { Gif } from '../interfaces/giph.interface';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';

// const gifsCache: Record<string, Gif[]> = {};

export default function useGifs() {
  const [previousSearches, setPreviousSearches] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }
    const gifList = await getGifsByQuery(term);
    setGifs(gifList);
  };

  const handleSearch = async (query: string) => {
    const formattedQuery = query.toLowerCase().trim();
    if (!formattedQuery || previousSearches.includes(formattedQuery)) {
      return;
    }
    const updatedPreviousSearches = [formattedQuery, ...previousSearches.slice(0, 7)]
    setPreviousSearches(updatedPreviousSearches);

    const gifList = await getGifsByQuery(query);

    setGifs(gifList);

    gifsCache.current[query] = gifList;
    console.log(gifsCache);
  };

  return {
    previousSearches,
    gifs,

    handleTermClicked,
    handleSearch
  }
}
