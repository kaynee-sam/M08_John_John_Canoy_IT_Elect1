import ChatBubble from './ChatBubble'
//import CommentSection from './CommentSection'
import ChatScreen from './ChatScreen'

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { setupDatabase } from "./database/dbSetup";
import Login from "./Authentication/Login";
import Signup from "./Authentication/Signup";
import UsersList from "./Authentication/UsersList";
import Profile from "./Authentication/Profile";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    setupDatabase();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen
          name="UsersList"
          component={UsersList}
          options={{ title: "Messenger" }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={({ route }) => ({
            title: route.params.chatPartner
              ? route.params.chatPartner.name
              : "Chat",
          })}
        />
        <Stack.Screen name="Profile" component={Profile} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
 

 
 
 