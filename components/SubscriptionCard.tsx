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
      className={`rounded-2xl p-5 ${
        expanded ? "bg-[#18181B]" : "bg-[#F3C649]"
      }`}
      style={!expanded && color ? { backgroundColor: color } : undefined}
    >
      {/* Primary Card View */}
      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center gap-3.5">
          <Image
            source={icon}
            className="rounded-xl"
            style={{ width: 48, height: 48 }}
          />
          <View className="flex-1">
            <Text
              numberOfLines={1}
              className={`font-sans-bold text-lg ${
                expanded ? "text-white" : "text-black"
              }`}
            >
              {name}
            </Text>
            <Text
              numberOfLines={1}
              className={`font-sans-medium text-sm ${
                expanded ? "text-stone-400" : "text-black/60"
              }`}
            >
              {category?.trim() ||
                plan?.trim() ||
                (renewalDate ? formatSubscriptionDateTime(renewalDate) : "")}
            </Text>
          </View>
        </View>

        <View className="ml-3 items-end">
          <Text
            className={`font-sans-bold text-lg ${
              expanded ? "text-white" : "text-black"
            }`}
          >
            {formatCurrency(price, currency)}
          </Text>
          <Text
            className={`font-sans-medium text-xs ${
              expanded ? "text-stone-400" : "text-black/60"
            }`}
          >
            {billing}
          </Text>
        </View>
      </View>

      {/* Expanded Accordion View */}
      {expanded && (
        <View className="mt-4 gap-2.5 border-t border-stone-800 pt-4">
          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-sm text-stone-400">
              Payment:
            </Text>
            <Text className="font-sans-bold text-sm text-white">
              {paymentMethod?.trim() ?? "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-sm text-stone-400">
              Category:
            </Text>
            <Text className="font-sans-bold text-sm text-white">
              {(category?.trim() || plan?.trim()) ?? "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-sm text-stone-400">
              Started:
            </Text>
            <Text className="font-sans-bold text-sm text-white">
              {startDate
                ? formatSubscriptionDateTime(startDate)
                : "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-sm text-stone-400">
              Renewal date:
            </Text>
            <Text className="font-sans-bold text-sm text-white">
              {renewalDate
                ? formatSubscriptionDateTime(renewalDate)
                : "Not provided"}
            </Text>
          </View>

          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-sm text-stone-400">
              Status:
            </Text>
            <Text className="font-sans-bold text-sm text-white">
              {status ? formatStatusLabel(status) : "Not provided"}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

export default SubscriptionCard;