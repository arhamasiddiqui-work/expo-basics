import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import images from "@/constants/images";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import { icons } from "@/constants/icons";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import SubscriptionCard from "@/components/SubscriptionCard";
import { useState } from "react";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);

  return (
    <SafeAreaView
      className="flex-1 bg-background"
    >
      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <>
            <View className="mb-7 flex flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Image
                  source={images.avatar}
                  className="rounded-full"
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 29,
                  }}
                />
                <Text className="ml-4 flex-1 text-[23px] font-sans-bold text-primary">
                  {HOME_USER.name}
                </Text>
              </View>

              <Pressable
                className="items-center justify-center rounded-full border border-gray-300 bg-white"
                style={{
                  width: 50,
                  height: 50,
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

            <View
              className="mb-8 rounded-[30px] bg-accent px-6 py-7"
              style={{
                minHeight: 60,
              }}
            >
              <Text className="text-lg font-sans-semibold text-white/80">
                Balance
              </Text>

              <View className="mt-auto flex-row items-end justify-between">
                <Text className="text-[36px] font-sans-extrabold text-white">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>

                <Text className="text-lg font-sans-semibold text-white">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
                </Text>
              </View>
            </View>

            <View className="mb-6">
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
                  paddingVertical: 6,
                }}
              />
            </View>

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
        ItemSeparatorComponent={() => <View className="h-4" />}
      />
    </SafeAreaView>
  );
}