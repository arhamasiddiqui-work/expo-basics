import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import {
  formatCurrency,
  formatStatusLabel,
  formatSubscriptionDateTime,
} from "@/lib/utils";

const SubscriptionCard = ({
  name,
  price,
  currency,
  icon,
  billing,
  color,
  category,
  plan,
  renewalDate,
  expanded,
  onPress,
  paymentMethod,
  startDate,
  status,
}: SubscriptionCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-3xl p-5"
      style={{
        backgroundColor: expanded ? "#B8E0D9" : color,
      }}
    >
      {/* Primary Card View */}
      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center gap-4">
          <Image
            source={icon}
            className="rounded-2xl"
            style={{
              width: 52,
              height: 52,
            }}
          />

          <View className="flex-1">
            <Text
              numberOfLines={1}
              className="text-lg font-sans-bold text-black"
            >
              {name}
            </Text>

            <Text
              numberOfLines={1}
              className="mt-1 text-sm font-sans-medium text-black/60"
            >
              {category?.trim() ||
                plan?.trim() ||
                (renewalDate ? formatSubscriptionDateTime(renewalDate) : "")}
            </Text>
          </View>
        </View>

        <View className="ml-4 items-end">
          <Text className="text-lg font-sans-bold text-black">
            {formatCurrency(price, currency)}
          </Text>

          <Text className="mt-1 text-xs font-sans-medium text-black/60">
            {billing}
          </Text>
        </View>
      </View>

      {/* Expanded Accordion View */}
      {expanded && (
        <View className="mt-5 gap-3 border-t border-black/20 pt-5">
          <View className="flex-row justify-between">
            <Text className="text-sm font-sans-medium text-black/60">
              Payment:
            </Text>

            <Text className="text-sm font-sans-bold text-black">
              {paymentMethod?.trim() ?? "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="text-sm font-sans-medium text-black/60">
              Category:
            </Text>

            <Text className="text-sm font-sans-bold text-black">
              {(category?.trim() || plan?.trim()) ?? "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="text-sm font-sans-medium text-black/60">
              Started:
            </Text>

            <Text className="text-sm font-sans-bold text-black">
              {startDate
                ? formatSubscriptionDateTime(startDate)
                : "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="text-sm font-sans-medium text-black/60">
              Renewal date:
            </Text>

            <Text className="text-sm font-sans-bold text-black">
              {renewalDate
                ? formatSubscriptionDateTime(renewalDate)
                : "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="text-sm font-sans-medium text-black/60">
              Status:
            </Text>

            <Text className="text-sm font-sans-bold text-black">
              {status ? formatStatusLabel(status) : "Not provided"}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

export default SubscriptionCard;
