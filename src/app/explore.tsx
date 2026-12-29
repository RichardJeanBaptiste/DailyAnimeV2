import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';


export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  // const insets = {
  //   ...safeAreaInsets,
  //   bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  // };
  // const theme = useTheme();

  // const contentPlatformStyle = Platform.select({
  //   android: {
  //     paddingTop: insets.top,
  //     paddingLeft: insets.left,
  //     paddingRight: insets.right,
  //     paddingBottom: insets.bottom,
  //   },
  //   web: {
  //     paddingTop: Spacing.six,
  //     paddingBottom: Spacing.four,
  //   },
  // });

  return (
    <SafeAreaView>
      <View>
        <Text>Explore Screen</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

});
