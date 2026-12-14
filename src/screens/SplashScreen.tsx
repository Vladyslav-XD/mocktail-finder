import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Easing, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
import { LinearGradient } from 'expo-linear-gradient';
import { AnimatedMartiniIcon } from '../components/AnimatedMartiniIcon';
import { duration, lightColors, sizes, splash } from '../theme';

// The splash is theme-independent and runs before the saved theme is loaded (it sits
// outside ThemeProvider), so it reads the light palette directly, not useTheme().
const colors = lightColors;

interface SplashScreenProps {
  /** when true the splash fades out (after duration.splashMinVisible) and calls onFinish */
  ready: boolean;
  onFinish: () => void;
}

/**
 * Keep the brand moment short: the native splash has already been shown before this.
 * The motion below is timed so that a full gradient sweep and several logo pulses
 * are visible within duration.splashMinVisible — slower cycles read as a static screen.
 * The timings are the duration.splash* tokens.
 */

export const SplashScreen = ({ ready, onFinish }: SplashScreenProps) => {
  const logoScale = useRef(new Animated.Value(splash.logoScaleFrom)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const gradientOpacity = useRef(new Animated.Value(splash.sheenOpacity.dim)).current;
  const gradientTranslateX = useRef(new Animated.Value(-width * splash.sheenTravel)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: duration.splashLogoIn,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: duration.splashLogoIn,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // Light sheen: brightens while it travels right, dims on the way back.
    const sheen = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(gradientOpacity, {
            toValue: splash.sheenOpacity.bright,
            duration: duration.splashSweep,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(gradientTranslateX, {
            toValue: 0,
            duration: duration.splashSweep,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(gradientOpacity, {
            toValue: splash.sheenOpacity.dim,
            duration: duration.splashSweep,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(gradientTranslateX, {
            toValue: -width * splash.sheenTravel,
            duration: duration.splashSweep,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ])
    );
    sheen.start();
    return () => sheen.stop();
  }, []);

  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMinTimeElapsed(true), duration.splashMinVisible);
    return () => clearTimeout(t);
  }, []);

  const finished = useRef(false);
  useEffect(() => {
    if (!ready || !minTimeElapsed || finished.current) return;
    finished.current = true;
    Animated.timing(screenOpacity, {
      toValue: 0,
      duration: duration.splashFadeOut,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(({ finished: done }) => {
      if (done) onFinish();
    });
  }, [ready, minTimeElapsed, screenOpacity, onFinish]);

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
      <LinearGradient
        colors={colors.splashGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View 
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: width * (1 + splash.sheenTravel),
          opacity: gradientOpacity,
          transform: [{ translateX: gradientTranslateX }],
        }}
      >
        <LinearGradient
          colors={colors.splashBubbles}
          start={{ x: 0, y: 0.2 }}
          end={{ x: 1, y: 0.8 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <View style={styles.centerContent}>
        <Animated.View
          style={[
            styles.logoWrap,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <AnimatedMartiniIcon size={sizes.splashLogo} color={colors.onGradient} pulseDuration={duration.splashLogoPulse} />
        </Animated.View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
    zIndex: 10,
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
