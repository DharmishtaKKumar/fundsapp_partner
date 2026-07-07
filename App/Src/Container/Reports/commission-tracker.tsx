/* File : commission-tracker.tsx
 * Description : commission tracker screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
// import { useNavigation } from '@react-navigation/native';
// import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';
import { HeaderTab } from '../../Components/Tabs';
import { TwoLineChart } from '../../Components/Charts';
import { PrimaryButton } from '../../Components/Buttons';
import Toast from 'react-native-toast-message';

const TABLE_DATA = [
  {
    id: 1,
    amc: 'HDFC MF',
    gross: '45k',
    tds: '2k',
    net: '43k',
    share: '36%',
  },
  {
    id: 2,
    amc: 'ICICI MF',
    gross: '30k',
    tds: '1.5k',
    net: '28.5k',
    share: '24%',
  },
  {
    id: 3,
    amc: 'SBI MF',
    gross: '25k',
    tds: '1k',
    net: '24k',
    share: '19%',
  },
];

const grossChartData = [
  { value: 90 },
  { value: 110 },
  { value: 60 },
  { value: 20 },
  { value: 30 },
  { value: 55 },
];

const netChartData = [
  { value: 40 },
  { value: 40 },
  { value: 70 },
  { value: 35 },
  { value: 65 },
  { value: 95 },
];

const xAxisLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

// Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'product-details': undefined;
// };

// // // Define the navigation prop type
// type NavigationType = StackNavigationProp<RootStackParamList>;

export default function CommissionTracker(): React.JSX.Element {
  // navigation variable
  // const navigation = useNavigation<NavigationType>();

  // Function - handleDownload
  const _handleDownload = () => {
    Toast.show({
      type: 'success',
      text1: 'Report downloaded successfully',
      props: {
        icon: true,
      },
    });
  };

  // INLINE component - revenue card
  const RevenueCard = (props: any) => {
    return (
      <View
        style={[
          Styles.backgroundColorWhiteOpacity43,
          Styles.borderWidth1,
          Styles.borderColorWhite,
          Styles.borderRadius16,
          Styles.padding16,
          Styles.width156,
          props?.marginRight && Styles.marginRight16,
        ]}
      >
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubicRegualr,
            Styles.colorGraniteGray,
          ]}
        >
          {props?.title}
        </Text>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.marginTop4,
            Styles.rubicMedium,
            props?.color ? props?.color : Styles.colorCynder,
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

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <HeaderTab
              navigationEnabled={true}
              type={2}
              screen_name={'Commission Tracker'}
              icon={false}
            />
          </View>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
            style={[Styles.flexOne, Styles.padding16]}
            contentContainerStyle={[Styles.paddingBottom100]}
          >
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubicRegualr,
                Styles.colorCynder,
              ]}
            >
              Overview
            </Text>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubicRegualr,
                Styles.colorGraniteGray,
              ]}
            >
              Monthly commission performance
            </Text>
            <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
              <RevenueCard title={'Total Commission'} text={'₹1.25L'} />
              <RevenueCard title={'Gross Commission'} text={'₹1.30L'} />
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
              <RevenueCard title={'TDS Deducted'} text={'₹5K'} />
              <RevenueCard title={'Top AMC'} text={'HDFC (₹45k)'} />
            </View>
            <View style={[Styles.marginTop16]}>
              <View style={[Styles.rowSpaceCenter]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubicRegualr,
                    Styles.colorCynder,
                  ]}
                >
                  Commission Trend Graph
                </Text>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.padding4,
                    Styles.rowCenter,
                    Styles.backgroundColorWhiteOpacity43,
                    Styles.borderWidth1,
                    Styles.borderRadius16,
                    Styles.borderColorWhite,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubicRegualr,
                      Styles.colorCynder,
                      Styles.marginRight4,
                    ]}
                  >
                    Monthly
                  </Text>
                  <Icon name="arrow" size={CONSTANTS.Width16} color={COLORS.PRIMARY_COLOR} />
                </TouchableOpacity>
              </View>
              <View
                style={[
                  Styles.marginTop16,
                  // Styles.padding16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius16,
                  Styles.backgroundColorWhiteOpacity43,
                ]}
              >
                {/* legend */}
                <View style={[Styles.rowCenter, Styles.marginTop24, Styles.marginLeft28]}>
                  <View style={[Styles.rowCenter, Styles.marginRight24]}>
                    <View
                      style={[
                        Styles.height10,
                        Styles.width10,
                        Styles.borderRadius2,
                        Styles.backgroundColorPrimary,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubicRegualr,
                        Styles.colorCynder,
                      ]}
                    >
                      Gross revenue
                    </Text>
                  </View>
                  <View style={[Styles.rowCenter]}>
                    <View
                      style={[
                        Styles.height10,
                        Styles.width10,
                        Styles.borderRadius2,
                        Styles.backgroundColorLightishGrey,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubicRegualr,
                        Styles.colorCynder,
                      ]}
                    >
                      Net revenue
                    </Text>
                  </View>
                </View>
                <View style={[Styles.alignSelfFlexEnd, Styles.marginRight16, Styles.marginBottom4]}>
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.rubicMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹35K <Text style={[Styles.colorGraniteGray]}>gross</Text>
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.rubicMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹30K <Text style={[Styles.colorGraniteGray]}>net</Text>
                  </Text>
                </View>
                <TwoLineChart
                  data1={grossChartData}
                  data2={netChartData}
                  xAxisLabels={xAxisLabels}
                />
              </View>
              <View style={[Styles.marginTop24]}>
                <View style={[Styles.row, Styles.paddingBottom8]}>
                  <Text
                    style={[
                      Styles.flexOne,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorGraniteGray,
                    ]}
                  >
                    AMC
                  </Text>

                  <Text
                    style={[
                      Styles.flexOne,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorGraniteGray,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Gross
                  </Text>

                  <Text
                    style={[
                      Styles.flexOne,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorGraniteGray,
                      Styles.textAlignCenter,
                    ]}
                  >
                    TDS
                  </Text>

                  <Text
                    style={[
                      Styles.flexOne,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorGraniteGray,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Net
                  </Text>
                  <Text
                    style={[
                      Styles.flexOne,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorGraniteGray,
                      Styles.textAlignRight,
                    ]}
                  >
                    %Share
                  </Text>
                </View>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#E5E7EB',
                    marginBottom: 16,
                  }}
                />
                {TABLE_DATA.map((item, index) => (
                  <View
                    key={item.id}
                    style={[Styles.row, index !== TABLE_DATA.length - 1 && Styles.marginBottom20]}
                  >
                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      {item.amc}
                    </Text>

                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {item.gross}
                    </Text>

                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {item.tds}
                    </Text>

                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {item.net}
                    </Text>
                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.textAlignRight,
                      ]}
                    >
                      {item.share}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
          <View
            style={[
              Styles.padding12,
              Styles.borderTopLeftRadius12,
              Styles.borderTopRightRadius12,
              Styles.backgroundColorWhiteOpacity66,
            ]}
          >
            <PrimaryButton
              is_both={true}
              secLabel="Download as CSV"
              primaryLabel="Download as PDF"
              is_regular={true}
              is_margin16={true}
              onPress={_handleDownload}
              onPressSec={_handleDownload}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
