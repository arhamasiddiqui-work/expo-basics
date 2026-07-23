import { Text, View, Pressable, Image } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import { useClerk, useUser } from "@clerk/expo";
import images from "@/constants/images";
import { usePostHog } from "posthog-react-native";
const SafeAreaView = styled(RNSafeAreaView);

const Settings = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  const posthog = usePostHog();

  const handleSignOut = async () => {
    posthog.capture("user_signed_out");
    try {
      await signOut();
      // Only reset analytics after successful sign-out
      posthog.reset();
    } catch (error) {
      console.error("Sign-out failed:", error);
      // Don't reset analytics if sign-out failed
    }
  };

  const displayName =
    user?.firstName ||
    user?.fullName ||
    user?.emailAddresses[0]?.emailAddress ||
    "User";
  const email = user?.emailAddresses[0]?.emailAddress;

  return (
    <SafeAreaView className="flex-1 bg-amber-100/70 " style={{padding: 13}}>
      <Text className="text-3xl font-sans-bold  mb-6">Settings</Text>

      {/* User Profile Section */}
      <View className="mt-8 rounded-3xl border  border-black/20 bg-amber-100/30 p-5">
        <View className="flex-row items-center gap-4 ">
          <Image
            source={user?.imageUrl ? { uri: user.imageUrl } : images.avatar}
            className="size-16 rounded-full"
          />
          <View className="flex-1">
            <Text className="text-lg font-sans-bold">{displayName}</Text>
            {email && (
              <Text className="text-sm font-sans-medium ">{email}</Text>
            )}
          </View>
        </View>
      </View>

      {/* Account Section */}
      <View className=" mt-8 rounded-3xl border border-black/20 bg-amber-100/30 p-5 mb-5">
        <Text className="text-base font-sans-semibold mb-3">Account Details:</Text>
        <View className="gap-2">
          <View className="flex-row justify-between items-center py-2">
            <Text className="text-sm font-sans-medium text-neutral-800">Account ID</Text>
            <Text
              className="text-sm font-sans-medium "
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {user?.id?.substring(0, 20)}...
            </Text>
          </View>
          <View className="flex-row justify-between items-center py-2">
            <Text className="text-sm font-sans-medium text-neutral-800">
              Joined
            </Text>
            <Text className="text-sm font-sans-medium text-primary">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "N/A"}
            </Text>
          </View>
        </View>
      </View>

      {/* Sign Out Button */}
      <Pressable
        className="mt-1 items-center rounded-2xl bg-orange-500 py-4  "
        onPress={handleSignOut}
      >
        <Text className=" text-base font-sans-bold text-white">Sign Out</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Settings;
