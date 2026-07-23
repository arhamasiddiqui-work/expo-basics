import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import { useUser } from "@clerk/expo";
import dayjs from "dayjs";
import { styled } from "nativewind";
import { usePostHog } from "posthog-react-native";
import { useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const { user } = useUser();
  const posthog = usePostHog();
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);
  const displayName =
    user?.firstName ||
    user?.fullName ||
    user?.emailAddresses[0]?.emailAddress ||
    "User";

  return (
    <SafeAreaView className="flex-1 bg-amber-100/70" style={{ padding: 10 }}>
      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <>
            {/* Header */}
            <View className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Image
                  source={
                    user?.imageUrl ? { uri: user.imageUrl } : images.avatar
                  }
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 29,
                  }}
                />

                <Text className="ml-2 text-lg font-sans-bold">
                  {displayName}
                </Text>
              </View>

              <Pressable
                className=" items-center justify-center rounded-full border border-black/20"
                style={{
                  width: 35,
                  height: 35,
                }}
              >
                <Image
                  source={icons.add}
                  style={{
                    width: 18,
                    height: 18,
                  }}
                />
              </Pressable>
            </View>

            {/* Balance Card */}
            <View
              className="my-2.5 min-h-40 justify-between gap-5 rounded-bl-4xl rounded-tr-4xl bg-amber-700 p-6"
              style={{
                height: 160,
              }}
            >
              <Text className="text-lg font-sans-medium text-white/80">
                Balance
              </Text>

              <View className=" flex-row items-end justify-between">
                <Text className="text-4xl font-sans-extrabold text-white">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>

                <Text className="pb-1 text-lg font-sans-semibold text-white">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
                </Text>
              </View>
            </View>

            {/* Upcoming */}
            <View className="mb-4">
              <ListHeading title="Upcoming" />

              <FlatList
                horizontal
                data={UPCOMING_SUBSCRIPTIONS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} />
                )}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingVertical: 4,
                }}
              />
            </View>

            {/* All Subscriptions */}
            <ListHeading title="All Subscriptions" />
          </>
        )}
        data={HOME_SUBSCRIPTIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SubscriptionCard
            {...item}
            expanded={expandedSubscriptionId === item.id}
            onPress={() =>
              setExpandedSubscriptionId((current) =>
                current === item.id ? null : item.id,
              )
            }
          />
        )}
        ItemSeparatorComponent={() => <View className="h-5" />}
        ListFooterComponent={() => <View className="h-26" />}
      />
    </SafeAreaView>
  );
}
