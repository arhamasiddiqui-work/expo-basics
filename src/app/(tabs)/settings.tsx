import { Text, View, Pressable, Image } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import images from "@/constants/images";

const SafeAreaView = styled(RNSafeAreaView);

const Settings = () => {
  // Temporary placeholder data until Clerk is added
  const displayName = "Arhama";
  const email = "arhama@example.com";

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="mb-6 text-3xl font-sans-bold text-primary">
        Settings
      </Text>

      {/* User Profile Section */}
      <View className="mb-5 rounded-3xl border border-border bg-card p-5">
        <View className="mb-4 flex-row items-center gap-4">
          <Image
            source={images.avatar}
            className="size-16 rounded-full"
          />

          <View className="flex-1">
            <Text className="text-lg font-sans-bold text-primary">
              {displayName}
            </Text>

            <Text className="text-sm font-sans-medium text-muted-foreground">
              {email}
            </Text>
          </View>
        </View>
      </View>

      {/* Account Section */}
      <View className="mb-5 rounded-3xl border border-border bg-card p-5">
        <Text className="mb-3 text-base font-sans-semibold text-primary">
          Account
        </Text>

        <View className="gap-2">
          <View className="flex-row items-center justify-between py-2">
            <Text className="text-sm font-sans-medium text-muted-foreground">
              Account ID
            </Text>

            <Text className="text-sm font-sans-medium text-primary">
              Not signed in
            </Text>
          </View>

          <View className="flex-row items-center justify-between py-2">
            <Text className="text-sm font-sans-medium text-muted-foreground">
              Joined
            </Text>

            <Text className="text-sm font-sans-medium text-primary">
              —
            </Text>
          </View>
        </View>
      </View>

      {/* Sign Out Button (Disabled until Clerk is added) */}
      <Pressable
        className="items-center rounded-2xl bg-destructive py-4 opacity-50"
        disabled
      >
        <Text className="text-base font-sans-bold text-white">
          Sign Out
        </Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Settings;