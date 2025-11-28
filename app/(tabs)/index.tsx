import { ResizeMode, Video } from 'expo-av';
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1">
        <Video 
          source={require("../../assets/bg/netvigilbg.mp4")}
          style={StyleSheet.absoluteFill} // fill the entire screen
          shouldPlay
          isLooping
          isMuted
          resizeMode={ResizeMode.COVER}
        />

      <View className="flex-1 justify-center items-center pr-32">
        <Text className="text-6xl leading-[80px] text-blue-400 font-bold -mt-32">Net Vigil</Text>
      </View>

      <View style={styles.stepContainer} className="px-8 pb-72">
        <Link href="/scan" asChild>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={require("../../assets/icons/search.png")} style={{ width: 40, height: 40, tintColor:'white'}} />
            <Text className="text-2xl text-white">Scan</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    flexDirection: 'row',   // Arrange children in a row
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
