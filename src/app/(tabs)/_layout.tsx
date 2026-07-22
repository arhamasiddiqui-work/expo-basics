import { Tabs } from "expo-router";
import { View, Image } from "react-native";
import { tabs } from "@/constants/data";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabIcon = ({
  focused,
  icon,
}: TabIconProps) => {
  return (
    <View className="items-center justify-center">
      <View
        className={`items-center justify-center rounded-full ${
          focused ? "bg-amber-400" : ""
        }`}
        style={{
          width: 52,
          height: 52,
        }}
      >
        <Image
          source={icon}
          resizeMode="contain"
          style={{
            width: 22,
            height: 22,
            tintColor: "#FFFFFF",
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
          left: 20,
          right: 20,
          bottom: Math.max(insets.bottom, 20),

          height: 72,

          borderRadius: 36,

          backgroundColor: "#171717",

          borderTopWidth: 0,

          elevation: 0,
          shadowOpacity: 0,
        },

        tabBarItemStyle: {
          justifyContent: "center",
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
              <TabIcon
                focused={focused}
                icon={tab.icon}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}