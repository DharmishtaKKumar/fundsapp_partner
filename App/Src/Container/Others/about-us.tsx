/* File : about-us.tsx
 * Description : about us
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const AboutUs: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the terms and condition
  const _handlePrivacyPolicy = () => {
    navigation.navigate('privacy-policy');
  };

  //Function to handle the terms and condition
  const _handleTermsCondition = () => {
    navigation.navigate('terms-condition');
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom24]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>

                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  About Us
                </Text>
              </View>

              <Image
                source={Images.about_us}
                style={[Styles.width328, Styles.height262]}
                resizeMode="contain"
              />

              <View style={[Styles.paddingTop16]}>
                <Image
                  source={Images.about_us_family}
                  style={[Styles.width328, Styles.height262]}
                  resizeMode="contain"
                />
              </View>

              <View
                style={[
                  Styles.height1,
                  Styles.backgroundColorGreyOpacity40,
                  Styles.marginVertical16,
                ]}
              />

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Transparency Matters
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}
                onPress={() => _handlePrivacyPolicy()}
              >
                <View style={[Styles.rowCenter]}>
                  <Icon
                    name={'order_icon'}
                    size={CONSTANTS.Width20}
                    color={COLORS.CYNDER}
                    style={[Styles.marginRight8]}
                  />
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.colorCynder,
                    ]}
                  >
                    Privacy Policy
                  </Text>
                </View>
                <Icon
                  name={'arrow'}
                  size={CONSTANTS.Width16}
                  color={COLORS.IRONSIDE_GREY}
                  style={[Styles.transForm270]}
                />
              </TouchableOpacity>
              <View
                style={[
                  Styles.height1,
                  Styles.backgroundColorGreyOpacity40,
                  Styles.marginVertical8,
                ]}
              />

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter, Styles.spaceBetween]}
                onPress={() => _handleTermsCondition()}
              >
                <View style={[Styles.rowCenter]}>
                  <Icon
                    name={'order_icon'}
                    size={CONSTANTS.Width20}
                    color={COLORS.CYNDER}
                    style={[Styles.marginRight8]}
                  />
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.colorCynder,
                    ]}
                  >
                    Terms & Conditions
                  </Text>
                </View>
                <Icon
                  name={'arrow'}
                  size={CONSTANTS.Width16}
                  color={COLORS.IRONSIDE_GREY}
                  style={[Styles.transForm270]}
                />
              </TouchableOpacity>
            </View>
            <View style={[Styles.center, Styles.paddingTop57, Styles.paddingBottom24]}>
              <Text>App Version 0.11.1.1</Text>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default AboutUs;
