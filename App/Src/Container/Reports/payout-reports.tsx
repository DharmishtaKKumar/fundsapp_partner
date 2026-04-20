/* File : payout-reports.tsx
 * Description : payout reports screen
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
import { CircleChart } from '../../Components/Charts';
import { PrimaryButton } from '../../Components/Buttons';
import Toast from 'react-native-toast-message';

const TABLE_DATA = [
  {
    id: 1,
    date: '10 Aug 25',
    amount: '25k',
    status: 'Paid',
    ref_id: '#TRX54678',
  },
  {
    id: 2,
    date: 'Jul 2025',
    amount: '15.5k',
    status: 'Paid',
    ref_id: '#TRX54712',
  },
  {
    id: 3,
    date: 'Jul 2025',
    amount: '15.5k',
    status: 'Pending',
    ref_id: '#TRX54712',
  },
];

const ALLOCATION_GRAPH = [
  { value: 80, color: '#AFDCFF', title: 'Equity' },
  { value: 20, color: '#FC8A8A', title: 'Debt' },
];

// Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'product-details': undefined;
// };

// // // Define the navigation prop type
// type NavigationType = StackNavigationProp<RootStackParamList>;

export default function PayoutReports(): React.JSX.Element {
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
              screen_name={'Payout reports'}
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
              Monthly payout performance
            </Text>
            <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
              <RevenueCard title={'Total Payouts'} text={'₹78.3 K'} />
              <RevenueCard title={'Paid'} text={'₹40.5k'} />
            </View>
            <View style={[Styles.marginTop16]}>
              <RevenueCard title={'Pending'} text={'₹37.8k'} />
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
                  Gross vs Net trend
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
                {/* legend */}
                <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                  <View style={[Styles.rowCenter, Styles.marginRight24]}>
                    <View
                      style={[
                        Styles.height6,
                        Styles.width6,
                        Styles.borderRadius8,
                        Styles.marginRight4,
                        { backgroundColor: '#AFDCFF' },
                      ]}
                    />
                    <Text style={[Styles.fontSize12, Styles.rubicRegualr, Styles.colorCynder]}>
                      40% Paid
                    </Text>
                  </View>

                  <View style={[Styles.rowCenter]}>
                    <View
                      style={[
                        Styles.height6,
                        Styles.width6,
                        Styles.borderRadius8,
                        Styles.marginRight4,
                        { backgroundColor: '#FC8A8A' },
                      ]}
                    />
                    <Text style={[Styles.fontSize12, Styles.rubicRegualr, Styles.colorCynder]}>
                      25% Pending
                    </Text>
                  </View>
                </View>
                <View style={[Styles.flexOne]}>
                  <CircleChart data={ALLOCATION_GRAPH} type={2} />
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
                    Date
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
                    Ref ID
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
                      {item.date}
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
                        item.status == 'Paid' ? Styles.colorSeaGreen : Styles.colorOrangish,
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
                      {item.ref_id}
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
