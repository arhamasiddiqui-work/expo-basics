import { View, Text, TouchableOpacity } from "react-native";

const ListHeading = ({ title }: ListHeadingProps) => {
  return (
    <View className="mb-5 mt-1 flex-row items-center justify-between">
      <Text className="text-2xl font-sans-bold">
        {title}
      </Text>

      <TouchableOpacity className="rounded-full border border-black/20 bg-orange-200 px-5 py-2">
        <Text className="text-base font-sans-semibold">
          View all
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListHeading;