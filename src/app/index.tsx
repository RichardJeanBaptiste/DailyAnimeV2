import IconButton from '@/components/IconButton';
import { useQuoteContext } from '@/components/QuoteContext';
import { Quote } from '@/Interfaces';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const testQuote = `Strength isn't the absence of fear. It's taking one more step while it's still there.`

export default function HomeScreen() {

  const {quoteJson, charJson} = useQuoteContext();

  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [quoteIndex, setIndex] = useState<number>(0);

  useEffect(() => {
    
    if(quoteJson) {
      setCurrentQuote(quoteJson[quoteIndex]);
    }

  },[quoteJson, charJson]);

  useEffect(() => {

    if(quoteJson) {
      setCurrentQuote(quoteJson[quoteIndex]);
    }
    
  },[quoteIndex, currentQuote]);


  return (
    <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.container}>
            
            {/********************************** Title ****************************************/}
            <View style={styles.title}>
              <Text>Icon</Text>
              <Text style={{ fontSize : 24 }}>Daily Anime</Text>
            </View>


            {/*********************************** Quotes *****************************************/}
            <View style={styles.quoteContainer}>
              <View style={styles.quoteTextContainer}>
                  <Text style={styles.quoteText}>{(currentQuote) ? currentQuote.quote: ""}</Text>
                  

                  <View style={styles.quoteInfoContainer}>
                      <Text style={{ marginLeft: '10%'}}>Icon</Text>
                      <View style={styles.quoteInfo}>
                        <Text>{(currentQuote) ? currentQuote.char_name : ""}</Text>
                        <Text>{(currentQuote) ? currentQuote.anime: ""}</Text>
                      </View>
                  </View>
              </View>
            </View>

            {/*********************************** Quote Buttons **********************************/}
            <View style={styles.quoteBtnContainer}>
                
                <IconButton src={require('@/assets/images/tabIcons/heart_icon.png')} onPress={() => (quoteJson) ? console.log(quoteJson[0]) : console.log("No Quote Data")}/>
                <IconButton src={require('@/assets/images/tabIcons/copy_icon.png')} onPress={() => (charJson) ? console.log(charJson[0]) : console.log("No Char Data")}/>
                <IconButton src={require('@/assets/images/tabIcons/export_icon.png')}/>
                <IconButton 
                  style={{ width: 150, borderRadius: '5%'}} 
                  width={100} 
                  text={"Another Quote"} 
                  startIcon={require('@/assets/images/tabIcons/rotate-right_icon.png')}
                  onPress={() => setIndex((prev) => prev += 1)}
                />
            </View>
            
        </View>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    position: 'relative'
  },
  title: {
    position:'absolute',
    top: '5%',
    left: '5%',
    display: 'flex',
    flexDirection: 'row',
    gap: 15
  },
  quoteContainer: {
    position: 'absolute',
    top: '15%',
    left: '5%',
    width: '90%',
    height: '80%',
    borderColor: 'black',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRadius: '5%',
  },
  quoteTextContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  quoteText: {
    width: '85%',
    height: '65%',
    position: 'absolute',
    top: '5%',
    left: '5%',
    fontSize: 36,
  },
  quoteInfoContainer: {
    position: 'absolute',
    top: '90%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    height: '15%',
    display: 'flex',
    flexDirection: 'row',
    gap: 25,
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  quoteInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  },
  quoteBtnContainer: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    height: '10%',
    gap: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
});

