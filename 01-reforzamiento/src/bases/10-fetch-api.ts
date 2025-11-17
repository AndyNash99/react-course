import type { GiphyRandomResponse, Gif } from "../data/giphy.response";

const API_KEY = "ZQMwtOBLuresRlIMzfoNNC9qBTMIYJB3"

const request = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g/`
);

function createImageElement(url: string) {
    const imageElement = document.createElement('img');
    imageElement.src = url;
    document.body.append(imageElement);
}

request
    .then((response) => response.json())
    .then(({ data }: GiphyRandomResponse) => {
        const imageUrl = data.images.original.url;
        createImageElement(imageUrl);
    })
    .catch((error) => {
        console.error(error);
    });