import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
 

export default function IconButton({src, text, style, startIcon, endIcon, width, height, onPress}: any) {
    return (
        <Pressable style={({ pressed }) => [styles.container, style, pressed && styles.pressed]} onPress={onPress}>
            <View style={{ width: (width) ? width: 20, height: (height) ? height: 20, display:'flex', flexDirection: 'row' }}>
                {(startIcon) ?
                    <Image
                        style={{ width: '20%', height: '100%', marginLeft: '-10%', marginRight: 10}}
                        source={startIcon}
                        contentFit = 'cover'
                    /> 
                    : 
                    <></>
                }

                {(text) ? 
                    <Text style={{ fontSize: 14, width: '100%'}}>{text}</Text>
                : 
                    <Image
                        style={{ width: '100%', height: '100%' }}
                        source={src}
                        contentFit="cover"
                    />
                }
                
                {(endIcon) ?
                    <Image
                        style={{ width: '100%', height: '100%'}}
                        source={endIcon}
                        contentFit = 'cover'
                    /> 
                    : 
                    <></>
                }
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        borderStyle: 'solid',
        borderColor: 'black',
        borderWidth: .5,
        borderRadius: '10%',
        width: 45,
        height: 45,
        alignItems: 'center',
        justifyContent: 'center'
    },
    pressed: {
        opacity: 0.2, // TouchableOpacity's default; 0.5-0.7 is subtler
    },
})