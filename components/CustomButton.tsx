import { CustomButtonProps } from "@/type";
import cn from "clsx";
import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

const CustomButton = ({
  onPress,
  title = "Click me",
  style,
  textStyle,
  leftIcon,
  isLoading = false,
}: CustomButtonProps) => {
  return (
    <Pressable 
    className={cn("custom-btn", style)} 
    onPress={onPress}
    >
      {leftIcon}
      <View className="flex-center flex-row">
        {isLoading ? (
          <ActivityIndicator size="small" color="white"/>
        ) : (
          <Text className={cn("text-white-100 paragraph-semibold", textStyle)}>{title}</Text>
        )}
      </View>
    </Pressable>
  );
};

export default CustomButton;
