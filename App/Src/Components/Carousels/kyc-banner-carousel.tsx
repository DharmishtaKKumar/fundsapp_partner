/* File : kyc-banner-carousel.tsx
 * Description : KYC banner carousel component
 * Author URI : https://evoqins.com
 * Integrations : react-native-reanimated-carousel
 * Version : v1.1
 */

import React from 'react';
import { View, TouchableOpacity, ImageBackground } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { Pagination } from 'react-native-reanimated-carousel';
import { scaleWidth } from '../../../Helper/responsive';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
// import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';

type KycBannerCarouselProps = {
  data?: number[];
  onPress?: () => void;
};

const KycBannerCarousel: React.FC<KycBannerCarouselProps> = ({ data = [1, 2, 3], onPress }) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  return (
    <View
      style={[Styles.flexOne, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom16]}
    >
      <Carousel
        ref={ref}
        style={{
          width: scaleWidth(360),
          height: 200,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        data={data}
        width={scaleWidth(360)}
        height={scaleWidth(150)}
        autoPlay={true}
        loop={true}
        autoPlayInterval={4000}
        onProgressChange={progress}
        renderItem={() => (
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            style={[
              Styles.width328,
              Styles.borderRadius20,
              Styles.borderWidth2,
              Styles.borderColorWhite,
              Styles.marginRight32,
              { backgroundColor: 'rgba(255, 255, 255, 0.25)' },
            ]}
            onPress={onPress}
          >
            <ImageBackground
              //source={Images.banner_bg}
              source={Images.home_carousel}
              style={[Styles.width328, Styles.height150]}
              imageStyle={[Styles.borderRadius20, { borderColor: '#FFFFFF', borderWidth: 2 }]}
            >
              {/* <Image
                source={Images.rebalance_funds}
                resizeMode={'contain'}
                style={[Styles.width65, Styles.height32, Styles.marginBottom4]}
              />

              <Text
                style={[
                  Styles.rubicMedium,
                  Styles.fontSize16,
                  Styles.colorCynder,
                  Styles.marginBottom2,
                ]}
              >
                Start your investment account
              </Text>
              <Text style={[Styles.rubicRegualr, Styles.fontSize14, Styles.colorIronSideGrey]}>
                few steps away from making your first investment
              </Text>

              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize14,
                    Styles.lineHeight24,
                    Styles.colorPrimary,
                  ]}
                >
                  Complete account creation
                </Text>
                <Icon
                  name={'arrow-right'}
                  size={CONSTANTS.Width16}
                  color={COLORS.PRIMARY_COLOR}
                  style={[Styles.marginLeft6]}
                />
              </View> */}
            </ImageBackground>
          </TouchableOpacity>
        )}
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

export default KycBannerCarousel;
