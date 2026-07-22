import { View, Text, Image } from "react-native";
import React from "react";
import { formatCurrency } from "@/lib/utils";

const UpcomingSubscriptionCard = ({
  name,
  price,
  daysLeft,
  icon,
  currency,
}: UpcomingSubscription) => {
  return (
    <View
      className="mr-4 rounded-3xl border border-black/20 p-5"
      style={{
        width: 180,
      }}
    >
      <View className="flex-row items-center">
        <Image
          source={icon}
          style={{
            width: 50,
            height: 50,
          }}
        />

        <View className="ml-3 flex-1">
          <Text className="text-lg font-sans-bold ">
            {formatCurrency(price, currency)}
          </Text>

          <Text className="mt-1 text-sm font-sans-medium text-black/70">
            {daysLeft > 1 ? `${daysLeft} days left` : "Last day"}
          </Text>
        </View>
      </View>

      <Text numberOfLines={1} className="mt-5 text-xl font-sans-bold">
        {name}
      </Text>
    </View>
  );
};

export default UpcomingSubscriptionCard;
