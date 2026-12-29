import { ReactNode, createContext, useContext, useState } from 'react';

interface Quote {
    id: number,
    character: string,
    quote: string,
}

interface Character {
    id: number,
    name: string,
    anime: string,
    biography: string,
    wiki: string,
    img_links: string[],
}

interface QuoteContextType {
    quoteJson: Quote[] | null,
    charJson: Character[] | null,
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export const QuoteProvider= ({children} : {children: ReactNode}) => {

    const [quoteJson, setQuoteJson] = useState(null);
    const [charJson, setCharJson] = useState(null);

    return (
        <QuoteContext.Provider value={{ quoteJson , charJson }}>
            {children}
        </QuoteContext.Provider>
    )
}

export const useQuoteContext = () => {
    const context = useContext(QuoteContext);

    if (!context) {
        throw new Error('useSearchContext must be used within a UserProvider');
    }
    
    return context;
}