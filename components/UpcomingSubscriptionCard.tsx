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
      className="mr-4 rounded-[24px] border border-gray-200 bg-background p-5"
      style={{
        width: 180,
      }}
    >
      <View className="flex-row items-center">
        <Image
          source={icon}
          style={{
            width: 52,
            height: 52,
          }}
        />

        <View className="ml-3 flex-1">
          <Text className="text-[18px] font-sans-bold text-primary">
            {formatCurrency(price, currency)}
          </Text>

          <Text className="mt-1 text-[13px] font-sans-medium text-gray-500">
            {daysLeft > 1 ? `${daysLeft} days left` : "Last day"}
          </Text>
        </View>
      </View>

      <Text
        numberOfLines={1}
        className="mt-5 text-[20px] font-sans-bold text-primary"
      >
        {name}
      </Text>
    </View>
  );
};

export default UpcomingSubscriptionCard;