export interface Character {
    id: number,
    name: string,
    anime: string,
    biography: string,
    wiki: string,
    img_links: string[],
}

export interface Quote {
    id: number,
    char_name: string,
    quote: string,
    anime: string,
}
