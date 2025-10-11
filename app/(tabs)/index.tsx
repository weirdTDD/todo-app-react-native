import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useTheme from "@/hooks/useTheme";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";



export default function Index() {
  const{ toggleDarkMode } =useTheme();

  const todos = useQuery(api.todos.getTodos);
  console.log(todos);

  const addTodo = useMutation(api.todos.addTodo);
  const clearAllTodos = useMutation(api.todos.clearAllTodos);
  const deleteTodo = useMutation(api.todos.deleteTodo)
;
  const { colors } = useTheme();

  return (
    <View style ={styles.container}>
     
      <Text style ={styles.content}>Edit app/index.tsx to edit this screen.</Text>
      <Link href="/settings">Go to settings</Link>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle the mood</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => addTodo({text:"Stretch my feet", isCompleted:false})}>
        <Text>add New task</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => clearAllTodos()}>
        <Text>clear all task</Text>
      </TouchableOpacity>

      {todos?.map((map) => (
        <View key={map._id}> 
          <Text style={{color:colors.danger}}>{map.text}</Text> 
          <TouchableOpacity onPress={() => deleteTodo({ id: map._id})}>
            <Text>Delete Task</Text>
          </TouchableOpacity>
        </View>
      ))}
     
    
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