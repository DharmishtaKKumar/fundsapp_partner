import React, { useEffect, useRef, useState } from 'react';
import { View, ImageBackground, Animated, Dimensions, Easing, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';

import App from '../../../Navigator/router';
const { width } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);

  const translateXA = useRef(new Animated.Value(0)).current;
  const translateXB = useRef(new Animated.Value(width)).current;
  const translateXC = useRef(new Animated.Value(width)).current;
  const scaleA = useRef(new Animated.Value(1)).current;
  const scaleAnimation = useRef<Animated.Value>(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.sequence([
      // Step 1: Zoom out
      Animated.timing(scaleA, {
        toValue: 64 / 121, // ≈ 0.52975
        duration: 500,
        useNativeDriver: true,
      }),
      // Step 2: Move left
      Animated.timing(translateXA, {
        toValue: -220, // move 100px to the left (adjust as needed)
        duration: 600,
        useNativeDriver: true,
      }),

      Animated.timing(translateXB, {
        toValue: 25, // move to center
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(translateXC, {
        toValue: -5, // move to center
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    Animated.timing(scaleAnimation, {
      toValue: 1,
      duration: 2500,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, [scaleAnimation]);

  useEffect(() => {
    const loader = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(loader);
  }, []);

  if (!loading) {
    return <App />;
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: 'white' }]} edges={[]}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'transparent'} />
      <View style={[Styles.flexGrowOne]}>
        <ImageBackground
          source={Images.background_gradient}
          style={[Styles.flexGrowOne, { overflow: 'hidden' }]}
        >
          <View
            style={[
              Styles.flexOne,
              Styles.justifyCenter,
              Styles.alignItemsCenter,
              Styles.marginTopMinus30,
            ]}
          >
            <View
              style={[
                Styles.row,
                Styles.justifyCenter,
                Styles.alignItemsCenter,
                Styles.paddingBottom8,
                { position: 'relative' },
              ]}
            >
              <Animated.Image
                source={Images.frame_w68}
                style={[
                  Styles.height120,
                  Styles.width68,
                  {
                    transform: [{ scale: scaleA }, { translateX: translateXA }],
                  },
                ]}
              />
            </View>
            <View style={[Styles.marginTopMinus88, Styles.marginLeftMinus8]}>
              <Animated.Image
                source={Images.logo_text}
                style={[
                  Styles.height38,
                  Styles.width190,
                  {
                    transform: [{ translateX: translateXB }],
                    marginLeft: 40,
                  },
                ]}
              />
            </View>

            <View style={[Styles.marginTop8]}>
              <Animated.Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikMedium,
                  Styles.colorIronSideGrey,
                  {
                    transform: [{ translateX: translateXC }],
                  },
                ]}
              >
                Your Gateway to Smarter Funds.
              </Animated.Text>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
