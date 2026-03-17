/* File : reports.tsx
 * Description : reports tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function Reports(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - handle view reports
  const _handleViewReports = (id: number) => {
    if (id == 1) {
      navigation.navigate('revenue-reports');
    } else if (id == 2) {
      navigation.navigate('payout-reports');
    } else if (id == 3) {
      navigation.navigate('sip-analysis');
    } else {
      navigation.navigate('commission-tracker');
    }
  };

  // INLINE component - details
  const Details = (props: any) => {
    return (
      <View
        style={[props?.end && Styles.alignItemsFlexEnd, props?.marginRight && Styles.marginRight24]}
      >
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorGraniteGray,
          ]}
        >
          {props?.label}
        </Text>
        <Text
          style={[
            Styles.rubicMedium,
            Styles.fontSize14,
            Styles.lineHeight20,
            props?.color ? props?.color : Styles.colorChineseBlack,
            Styles.marginTop6,
          ]}
        >
          {props?.text}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne, Styles.paddingBottom50]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight32,
                Styles.rubikRegular,
                Styles.colorCynder,
                Styles.marginBottom2,
              ]}
            >
              Reports
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubicLight,
                Styles.colorCynder,
              ]}
            >
              Track performance and business insights
            </Text>
          </View>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            contentContainerStyle={[Styles.paddingBottom50]}
          >
            <View
              style={[
                Styles.padding8,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.borderRadius16,
                Styles.marginBottom16,
              ]}
            >
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.padding12,
                  Styles.backgroundColorWhiteOpacity48,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom14,
                ]}
                onPress={() => _handleViewReports(1)}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.heightWidth24,
                      Styles.center,
                      Styles.borderRadius4,
                      Styles.borderColorSoftPeach,
                      Styles.borderWidth1,
                      Styles.marginRight8,
                    ]}
                  >
                    <Image
                      source={Images.rupee}
                      style={[Styles.height18, Styles.width18]}
                      resizeMode="contain"
                    />
                  </View>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    Revenue Reports
                  </Text>
                </View>
                <Icon name="arrow-right" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width16} />
              </TouchableOpacity>
              <View style={[Styles.rowCenter]}>
                <Details label={'Gross revenue'} text={'₹1.25 L'} marginRight />
                <Details label={'Net revenue'} text={'₹1.05 L'} marginRight />
                <Details label={'MoM'} text={'+7%'} color={[Styles.colorSeaGreen]} marginRight />
              </View>
            </View>
            <View
              style={[
                Styles.padding8,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.borderRadius16,
                Styles.marginBottom16,
              ]}
            >
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.padding12,
                  Styles.backgroundColorWhiteOpacity48,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom14,
                ]}
                onPress={() => _handleViewReports(2)}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.heightWidth24,
                      Styles.center,
                      Styles.borderRadius4,
                      Styles.borderColorSoftPeach,
                      Styles.borderWidth1,
                      Styles.marginRight8,
                    ]}
                  >
                    <Image
                      source={Images.currency_exchange}
                      style={[Styles.height18, Styles.width18]}
                      resizeMode="contain"
                    />
                  </View>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    Payout Reports
                  </Text>
                </View>
                <Icon name="arrow-right" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width16} />
              </TouchableOpacity>
              <View style={[Styles.rowCenter]}>
                <Details label={'Last payout '} text={'₹40.5 K '} marginRight />
                <Details label={'Pending payouts '} text={'₹37.8 K'} marginRight />
              </View>
            </View>
            <View
              style={[
                Styles.padding8,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.borderRadius16,
                Styles.marginBottom16,
              ]}
            >
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.padding12,
                  Styles.backgroundColorWhiteOpacity48,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom14,
                ]}
                onPress={() => _handleViewReports(3)}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.heightWidth24,
                      Styles.center,
                      Styles.borderRadius4,
                      Styles.borderColorSoftPeach,
                      Styles.borderWidth1,
                      Styles.marginRight8,
                    ]}
                  >
                    <Image
                      source={Images.year}
                      style={[Styles.height18, Styles.width18]}
                      resizeMode="contain"
                    />
                  </View>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    SIP Analysis
                  </Text>
                </View>
                <Icon name="arrow-right" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width16} />
              </TouchableOpacity>
              <View style={[Styles.rowCenter]}>
                <Details label={'Retention'} text={'92%'} marginRight />
                <Details
                  label={'Growth'}
                  text={'+12%'}
                  marginRight
                  color={[Styles.colorSeaGreen]}
                />
                <Details label={'New'} text={'+25'} marginRight />
                <Details
                  label={'Discontinued'}
                  text={'-8'}
                  marginRight
                  color={[Styles.colorLavaRed]}
                />
              </View>
            </View>
            <View
              style={[
                Styles.padding8,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.borderRadius16,
                Styles.marginBottom16,
              ]}
            >
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.padding12,
                  Styles.backgroundColorWhiteOpacity48,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom14,
                ]}
                onPress={() => _handleViewReports(4)}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.heightWidth24,
                      Styles.center,
                      Styles.borderRadius4,
                      Styles.borderColorSoftPeach,
                      Styles.borderWidth1,
                      Styles.marginRight8,
                    ]}
                  >
                    <Image
                      source={Images.business}
                      style={[Styles.height18, Styles.width18]}
                      resizeMode="contain"
                    />
                  </View>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    SIP Analysis
                  </Text>
                </View>
                <Icon name="arrow-right" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width16} />
              </TouchableOpacity>
              <View style={[Styles.rowCenter]}>
                <Details label={'Total comisssion'} text={'₹1.25 L'} marginRight />
                <Details label={'Top AMC'} text={'HDFC (₹45k)'} marginRight />
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
