import { useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import dayjs from "dayjs";

import images from "@/constants/images";
import { icons } from "@/constants/icons";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import { formatCurrency } from "@/lib/utils";
import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import SubscriptionCard from "@/components/SubscriptionCard";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);

  return (
    <SafeAreaView className="flex-1" style={{padding:15}}>
      <FlatList
        ListHeaderComponent={() => (
          <>
            {/* User Profile Header */}
            <View className="mb-6 flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Image
                  source={images.avatar}
                  className="rounded-full"
                  style={{ width: 48, height: 48 }}
                />
                <Text className="font-sans-bold text-xl text-black">
                  {HOME_USER.name}
                </Text>
              </View>

              <Pressable className="h-10 w-10 items-center justify-center rounded-full border border-black/20 ">
                <Image
                  source={icons.add}
                  style={{ width: 16, height: 16 }}
                />
              </Pressable>
            </View>

            {/* Balance Card */}
            <View className="mb-8 h-44 justify-between rounded-3xl p-6">
              <Text className="font-sans-semibold text-lg ">
                Balance
              </Text>

              <View className="flex-row items-baseline justify-between">
                <Text className="font-sans-extrabold text-4xl ">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>

                <Text className="font-sans-medium text-white/80">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
                </Text>
              </View>
            </View>

            {/* Upcoming Section */}
            <View className="mb-6 flex">
              <ListHeading title="Upcoming" />

              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  <Text className="py-4 font-sans-medium text-sm text-black/60">
                    No upcoming renewals yet.
                  </Text>
                }
              />
            </View>

            {/* All Subscriptions Title */}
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
                current === item.id ? null : item.id
              )
            }
          />
        )}
        extraData={expandedSubscriptionId}
        ItemSeparatorComponent={() => <View className="h-3" />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text className="py-4 font-sans-medium text-sm text-black/60">
            No subscriptions yet.
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </SafeAreaView>
  );
}