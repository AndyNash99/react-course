import type { GiphyRandomResponse, Gif } from "../data/giphy.response";

const API_KEY = "ZQMwtOBLuresRlIMzfoNNC9qBTMIYJB3"

function createImageElement(url: string) {
    const imageElement = document.createElement('img');
    imageElement.src = url;
    document.body.append(imageElement);
}

async function getRandomGifUrl() {
    const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`
    );
    const { data }: GiphyRandomResponse = await response.json();
    return data.images.original.url;
}

getRandomGifUrl().then((url) => {
    createImageElement(url);
});