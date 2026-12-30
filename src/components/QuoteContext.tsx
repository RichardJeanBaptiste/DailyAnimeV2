import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { useQueries } from '@tanstack/react-query';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';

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

const supabaseUrl = process.env?.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseKey = process.env?.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

const supabase = createClient(
    supabaseUrl,
    supabaseKey,
    {
        auth: {
            storage: AsyncStorage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        }
    }
)

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export const QuoteProvider= ({children} : {children: ReactNode}) => {

    const [quoteJson, setQuoteJson] = useState(null);
    const [charJson, setCharJson] = useState<Character[] | null>(null);

    const getQuotes = async () => {

        //let json;

        const { data, error } = await supabase.rpc('get_quotes_json');

        if(error) throw error;

        //json = JSON.stringify(data, null, 2);

        return data;
    }

    const getChars = async () => {

        const { data, error } = await supabase.from('characters').select('*');

        if (error) throw error;

        return data;
    }

    const [quotesQuery, charsQuery] = useQueries({
        queries: [
            {queryKey: ['quoteData'], queryFn: getQuotes},
            {queryKey: ['charData'], queryFn: getChars}
        ]
    });

    useEffect(() => {

        if(quotesQuery.data && charsQuery.data) {
            setQuoteJson(quotesQuery.data);
            setCharJson(charsQuery.data);

            console.log(charsQuery.data);
        }

        setTimeout(() => {
            console.log("Data Loading");
        }, 15000)


    },[quotesQuery.data, charsQuery.data]);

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