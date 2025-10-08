import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useTheme from "@/hooks/useTheme";

export default function Index() {
  const{ toggleDarkMode } =useTheme();

  return (
    <View style ={styles.container}>
      <Text style ={styles.content}>Edit app/index.tsx to edit this screen.</Text>
      <Link href="/settings">Go to settings</Link>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle the mood</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex:1,
    alignItems:"center",
    justifyContent:"center",
    gap: 10,

  },
  content: {
    fontSize:22,
    fontWeight:600,
    marginBottom:12,
  }
})