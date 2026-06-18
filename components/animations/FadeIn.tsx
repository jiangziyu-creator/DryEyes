import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle, StyleProp } from 'react-native';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  delay?: number;
  duration?: number;
};

export default function FadeIn({ children, style, delay = 0, duration = 400 }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration, delay, useNativeDriver: true }).start();
    Animated.timing(translateY, { toValue: 0, duration, delay, useNativeDriver: true }).start();
  }, [opacity, translateY, delay, duration]);

  return (
    <Animated.View
      style={[{ opacity, transform: [{ translateY }] }, style as any]}
    >
      {children}
    </Animated.View>
  );
}
