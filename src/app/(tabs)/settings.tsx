import { Text, View } from "react-native";
import { SignIn, SignInButton, UserProfile, UserButton } from "@clerk/expo/web";

const Settings = () => {
  return (
    <View>
      <Text>Settings</Text>

      <View className="flex">

      <SignInButton />

      <UserButton />


        
      </View>
    </View>
  );
};
export default Settings;
