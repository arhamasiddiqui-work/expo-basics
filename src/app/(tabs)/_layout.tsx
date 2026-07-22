import { Tabs } from "expo-router";
import { View, Image } from "react-native";
import { tabs } from "@/constants/data";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className="items-center justify-center">
      <View
        className={`items-center justify-center rounded-full ${
          focused ? "bg-amber-500/95" : ""
        }`}
        style={{
          width: 38,
          height: 38,
        }}
      >
        <Image
          source={icon}
          resizeMode="contain"
          style={{
            width: 32,
            height: 29,
          }}
        />
      </View>
    </View>
  );
};

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, 10),
          height: 60,
          marginHorizontal: 20,
          borderRadius: 40,
          backgroundColor: colors.primary,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 10,
        },
        tabBarIconStyle: {
          height: 20,
          alignItems: "center",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
