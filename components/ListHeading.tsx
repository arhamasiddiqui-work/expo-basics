import { View, Text, TouchableOpacity } from "react-native";

const ListHeading = ({ title }: ListHeadingProps) => {
  return (
    <View className="mb-5 mt-2 flex-row items-center justify-between">
      <Text className="text-[28px] font-sans-bold text-primary">
        {title}
      </Text>

      <TouchableOpacity className="rounded-full border border-gray-300 bg-white px-5 py-2">
        <Text className="text-[15px] font-sans-semibold text-primary">
          View all
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListHeading;