/* File : onboarding.tsx
 * Description : onboarding screen for app
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */
import React, { useRef } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import Icon from '../../../Assets/icon';

// on board data
const ONBOARD_DATA = [
  {
    id: 1,
    title: 'Baskets Built Around Your Financial Goals',
  },
  {
    id: 2,
    title: 'Make “someday” a solid plan.',
  },
  {
    id: 3,
    title: 'Your Portfolio, Your Financial Story',
  },
  {
    id: 4,
    title: 'Sync Your Portfolio, Get Personal Advice',
  },
];

const Onboarding: React.FC = () => {
  // reference variables
  const introRef = useRef<any>(null);

  //useState variables

  // Inline component - progress indicator
  const ProgressIndicator = () => {
    const _handlePrev = () => {
      if (UIIndex > 0 && introRef.current) {
        introRef.current.scrollToIndex({ index: UIIndex - 1 });
      }
    };

    const _handleNext = () => {
      if (UIIndex < ONBOARD_DATA.length - 1 && introRef.current) {
        introRef.current.scrollToIndex({ index: UIIndex + 1 });
      }
    };

    return (
      <View
        style={[
          Styles.flexOne,
          // Styles.rowSpaceCenter,
          // Styles.paddingVertical16,
          // Styles.marginBottom32,
        ]}
      >
        <TouchableOpacity activeOpacity={0.8} onPress={_handlePrev}>
          <Icon
            name="right-arrow"
            // size={scaleWidth(18)}
            // color={COLORS.BLACK}
            // style={[Styles.transForm180]}
          />
        </TouchableOpacity>
        <View style={[Styles.rowCenter]}>
          {ONBOARD_DATA.map((item, index) => (
            <View
              key={index}
              style={[
                // Styles.Height3,
                // Styles.Width40,
                // Styles.borderRadius6,
                // index == UIIndex
                // ? Styles.backgroundPrimaryColor
                // : Styles.backgroundColorLavenderMist,
                index != ONBOARD_DATA.length - 1 && Styles.marginRight4,
              ]}
            />
          ))}
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={_handleNext}>
          {/* <Icon name="right-arrow" size={scaleWidth(18)} color={COLORS.BLACK} /> */}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne]}>
      <ImageBackground source={Images.background_screen} style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.line_image}
          style={[Styles.alignItemsCenter, Styles.height287]}
        >
          <View style={[Styles.paddingTop40, Styles.paddingHorizontal16]}>
            <HeaderTab />
            <ScrollView
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.flexGrowOne]}
              overScrollMode={'never'}
            >
              <SwiperFlatList
                autoplay={true}
                autoplayLoop={true}
                index={UIIndex}
                data={ONBOARD_DATA}
                scrollEnabled={true}
                overScrollMode={'never'}
                bounces={false}
                ref={introRef}
                style={[Styles.flexOne]}
                onChangeIndex={({ index }) => setUIIndex(index)}
                renderItem={({ item }) => (
                  <View style={[]}>
                    <View style={[Styles.paddingTop50, Styles.paddingHorizontal20]}>
                      <Text
                        style={[
                          Styles.fontSize28,
                          Styles.lineHeight36,
                          Styles.rubikMedium,
                          Styles.colorCynder,
                          Styles.textAlignCenter,
                        ]}
                      >
                        Smarter Fund Choices Start Here
                      </Text>
                    </View>
                    {/* container */}
                    <View
                      style={[Styles.flexOne, Styles.paddingHorizontal16, Styles.justifyFlexEnd]}
                    >
                      {/* description */}
                      <View>
                        <Text>{item.title}</Text>
                      </View>
                    </View>
                  </View>
                )}
              />
              <View
                style={[
                  // Styles.backgroundColorPureWhite,
                  Styles.paddingHorizontal16,
                  // Styles.paddingBottom32,
                ]}
              >
                {/* progress indicator */}
                <ProgressIndicator />
                {/* get started button */}
                {/* <PrimaryButton
              type={1}
              label={'Get Started'}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_getStart}
            /> */}
              </View>
            </ScrollView>
          </View>
        </ImageBackground>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Onboarding;
