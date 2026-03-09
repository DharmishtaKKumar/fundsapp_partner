/* File : goal-investments-carousel.tsx
 * Description : Goal investments carousel component
 * Author URI : https://evoqins.com
 * Integrations : react-native-reanimated-carousel
 * Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image, ImageBackground } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { Pagination } from 'react-native-reanimated-carousel';
import { scaleWidth } from '../../../Helper/responsive';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';
import { ProgressBar } from '../Charts';

type GoalInvestmentsCarouselProps = {
  data?: number[];
  onPress?: () => void;
};

const GoalInvestmentsCarousel: React.FC<GoalInvestmentsCarouselProps> = ({
  data = [1, 2, 3],
  onPress,
}) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  return (
    <View style={[Styles.marginTop1, Styles.marginHorizontal8, Styles.overFlow]}>
      <Carousel
        ref={ref}
        style={{
          width: scaleWidth(360),
          height: scaleWidth(146),
          justifyContent: 'center',
          alignItems: 'center',
        }}
        data={data}
        width={scaleWidth(360)}
        height={scaleWidth(146)}
        autoPlay={true}
        loop={true}
        autoPlayInterval={4500}
        onProgressChange={progress}
        renderItem={() => {
          return (
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.width312,
                Styles.marginRight48,
                Styles.borderRadius32,
                Styles.borderColorWhite,
                Styles.borderWidth2,
              ]}
              onPress={onPress}
            >
              <ImageBackground
                source={Images.blur_bg}
                style={[Styles.padding16, Styles.paddingBottom32]}
                imageStyle={[Styles.borderRadius24, Styles.borderColorWhite, Styles.borderWidth2]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                  <View style={[Styles.rowCenter]}>
                    <View
                      style={[
                        Styles.heightWidth24,
                        Styles.padding4,
                        Styles.borderRadius4,
                        Styles.borderWidth2,
                        Styles.borderColorSoftPeach,
                        Styles.marginRight6,
                        Styles.center,
                      ]}
                    >
                      <Image
                        source={Images.house}
                        resizeMode={'contain'}
                        style={[Styles.width20, Styles.height20]}
                      />
                    </View>
                    <Text
                      style={[
                        Styles.rubicMedium,
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.colorCynder,
                      ]}
                    >
                      New House
                    </Text>
                  </View>

                  <Icon
                    name={'arrow-right'}
                    size={CONSTANTS.Width16}
                    color={COLORS.PRIMARY_COLOR}
                  />
                </View>

                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorCynder,
                  ]}
                >
                  You are <Text style={[Styles.rubicMedium]}>62%</Text> closer to your goal keep
                  investing to reach your goal of{' '}
                  <Text style={[Styles.rubicMedium]}>₹5,00,000</Text>
                </Text>

                <ProgressBar percentage={62} />
              </ImageBackground>
            </TouchableOpacity>
          );
        }}
      />

      <Pagination.Custom
        progress={progress}
        data={data}
        dotStyle={{
          backgroundColor: 'white',
          borderRadius: 50,
          height: 4,
          width: 4,
        }}
        activeDotStyle={{
          backgroundColor: COLORS.PRIMARY_COLOR,
          borderRadius: 50,
          width: 8,
          height: 4,
        }}
        containerStyle={{ gap: 5, marginTop: 10 }}
        onPress={onPressPagination}
      />
    </View>
  );
};

export default GoalInvestmentsCarousel;
