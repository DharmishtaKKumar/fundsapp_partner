/* File : sip-analysis.tsx
 * Description : sip analysis screen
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
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';
import { HeaderTab } from '../../Components/Tabs';
import { BarAreaChart } from '../../Components/Charts';
import { PrimaryButton } from '../../Components/Buttons';
import Toast from 'react-native-toast-message';

const TABLE_DATA = [
  {
    id: 1,
    client: 'Rajesh K',
    amount: '5k',
    start_date: 'Jan 2025',
    status: 'Active',
    retention: '95%',
  },
  {
    id: 2,
    client: 'Rajesh K',
    amount: '5k',
    start_date: 'Feb 2025',
    status: 'Active',
    retention: '95%',
  },
  {
    id: 3,
    client: 'Rajesh K',
    amount: '5k',
    start_date: 'Mar 2025',
    status: 'Inactive',
    retention: '95%',
  },
];

const barData = [
  { value: 40, label: 'Jan' },
  { value: 55, label: 'Feb' },
  { value: 70, label: 'Mar' },
  { value: 65, label: 'Apr' },
  { value: 85, label: 'May' },
  { value: 60, label: 'Jun' },
  { value: 45, label: 'Jul' },
];

const lineData = [
  { value: 30 },
  { value: 50 },
  { value: 70 },
  { value: 60 },
  { value: 50 },
  { value: 40 },
  { value: 35 },
];

export default function SipAnalysis(): React.JSX.Element {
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
              screen_name={'SIP analysis'}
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
              Monthly SIP analysis
            </Text>
            <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
              <RevenueCard title={'SIP Book Value'} text={'₹78.3 K'} />
              <RevenueCard title={'New SIPs'} text={'₹40.5k'} />
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
              <RevenueCard title={'Discontinued'} text={'₹37.8k'} />
              <RevenueCard title={'Discontinued'} text={'₹37.8k'} />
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
                  SIP Growth & Retention Trend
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
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius16,
                  Styles.backgroundColorWhiteOpacity43,
                  Styles.padding24,
                ]}
              >
                <View style={[Styles.flexOne]}>
                  <BarAreaChart
                    data2={barData}
                    line_data={lineData}
                    width={CONSTANTS.Width320}
                    type={1}
                    isLine
                  />
                </View>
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
                    Client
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
                    Amount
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
                    Start Date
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
                    Status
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
                    Retention%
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
                      {item.client}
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
                      {item.amount}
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
                      {item.start_date}
                    </Text>

                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        item.status == 'Active' ? Styles.colorSeaGreen : Styles.colorLavaRed,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {item.status}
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
                      {item.retention}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
          <View
            style={[
              Styles.padding16,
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
