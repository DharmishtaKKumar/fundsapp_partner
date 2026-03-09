/* File : home.tsx
 * Description : home screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Image,
  TouchableOpacity,
  FlatList,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import { Icon } from '../../../Navigator/router';
import { FundCard, DashboardCard, PerformanceChartCard, LineChartSummaryCard } from '../../Components/Cards';
import { KycBannerCarousel, GoalInvestmentsCarousel } from '../../Components/Carousels';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  list: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const INVESTMENT_TOOLKIT = [
  {
    icon: 'daily-sip',
    label: 'Daily SIP',
  },
  {
    icon: 'nfo',
    label: 'NFO',
  },
  {
    icon: 'daily-sip',
    label: 'Top Rated',
  },
  {
    icon: 'flash',
    label: 'Insta Redeem',
  },
];

const GOALS = [
  {
    image: Images.retire,
    name: 'Retire\nEarly',
  },
  {
    image: Images.kids_education,
    name: 'Kids\nEducation',
  },
  {
    image: Images.emergency,
    name: 'Save for\nEmergency',
  },
  {
    image: Images.custom,
    name: 'Create\nCustom',
  },
];

const FUNDS_CATEGORY = [
  {
    id: null,
    name: 'AUM',
  },
  {
    id: 1,
    name: 'Clients',
  },
  {
    id: 2,
    name: 'SIP Book',
  },
  {
    id: 3,
    name: 'Revenue',
  },
];

const FUNDS_LIST = [
  {
    image: Images.icici,
    name: 'ICICI Prudential Large Cap Fund Direct Growth',
    returns: 38.22,
    category: 'Equity',
    cap: 'Large Cap',
    returns_tenure: '3Y',
    rating: 5,
  },
  {
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    returns: 31.52,
    category: 'Equity',
    cap: 'Flexi Cap',
    returns_tenure: '3Y',
    rating: 4,
  },
  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Equity',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    rating: 5,
  },
];

const LEARN_LIST = [Images.high_return, Images.safe_your_money, Images.high_return];

// Progressive AUM growth trend (smooth upward curve for chart)
const CHART_DATA = [
  { value: 10, yName: 'Jun 1', showLabel: true },
  { value: 12, yName: 'Jun 7', showLabel: false },
  { value: 14, yName: 'Jun 14', showLabel: false },
  { value: 15, yName: 'Jun 21', showLabel: false },
  { value: 17, yName: 'Jun 28', showLabel: false },
  { value: 19, yName: 'Jul 5', showLabel: true },
  { value: 21, yName: 'Jul 12', showLabel: false },
  { value: 22, yName: 'Jul 19', showLabel: false },
  { value: 24, yName: 'Jul 26', showLabel: false },
  { value: 26, yName: 'Aug 2', showLabel: true },
  { value: 27, yName: 'Aug 9', showLabel: false },
  { value: 29, yName: 'Aug 16', showLabel: false },
  { value: 30, yName: 'Aug 23', showLabel: false },
  { value: 32, yName: 'Aug 30', showLabel: false },
  { value: 34, yName: 'Sep 6', showLabel: true },
  { value: 35, yName: 'Sep 13', showLabel: false },
  { value: 36, yName: 'Sep 20', showLabel: false },
  { value: 38, yName: 'Sep 27', showLabel: false },
  { value: 39, yName: 'Oct 4', showLabel: true },
  { value: 40, yName: 'Oct 11', showLabel: false },
  { value: 42, yName: 'Oct 18', showLabel: false },
  { value: 43, yName: 'Oct 25', showLabel: false },
  { value: 45, yName: 'Nov 1', showLabel: true },
  { value: 46, yName: 'Nov 8', showLabel: false },
  { value: 48, yName: 'Nov 15', showLabel: false },
  { value: 49, yName: 'Nov 22', showLabel: false },
  { value: 51, yName: 'Nov 29', showLabel: false },
  { value: 52, yName: 'Dec 6', showLabel: true },
  { value: 54, yName: 'Dec 13', showLabel: false },
  { value: 55, yName: 'Dec 20', showLabel: false },
  { value: 57, yName: 'Dec 27', showLabel: false },
];
export default function Home(): React.JSX.Element {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();
  // const isFocused = useIsFocused();

  // useState variable
  // const [screenLoading, setScreenLoading] = useState<boolean>(true);
  const [selectedFund, setSelectedFund] = useState(null);

  // handling fund category
  const _handleFundCategory = (id: number | null) => {
    console.log('id:', id);

    setSelectedFund(id);
  };

  // handling fund
  const _handleFund = (id: number) => {
    console.log('id :', id);
  };

  //Function to handle the kyc banner
  const _handleKyc = () => {
    navigation.navigate('initial-kyc-step');
  };

  // handle profile
  const _handleProfile = () => {
    navigation.navigate('profile');
  };

  //Function to handle the notification
  const _handleNotification = () => {
    navigation.navigate('notification');
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <ScrollView
        style={[Styles.flexOne]}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        showsVerticalScrollIndicator={false}
        overScrollMode={'never'}
      >
        <View style={[Styles.flexOne]}>
          <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
            <View
              style={[
                Styles.rowCenter,
                Styles.spaceBetween,
                Styles.marginTop16,
                Styles.paddingHorizontal16,
              ]}
            >
              <Image
                source={Images.logo_with_name}
                resizeMode={'contain'}
                style={[Styles.width118, Styles.height24]}
              />

              <View
                style={[
                  Styles.rowCenter,
                  Styles.padding4,
                  Styles.borderRadius100,
                  Styles.backgroundColorPureWhite,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={() => _handleNotification()}
                >
                  <Icon
                    name={'notification'}
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK}
                    style={[Styles.padding8, Styles.marginRight8]}
                  />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.8} onPress={() => _handleProfile()}>
                  <Image
                    source={Images.profile_picture}
                    resizeMode={'contain'}
                    style={[Styles.heightWidth40]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.rowCenter]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize16,
                  Styles.lineHeight32,
                  Styles.colorCynder,
                ]}
              >
                Welcome, Aarav!{' '}
              </Text>
              <View style={{ transform: [{ scaleX: -1 }] }}>
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize16,
                    Styles.lineHeight32,
                    Styles.colorCynder,
                  ]}
                >
                  👋
                </Text>
              </View>
            </View>

            <DashboardCard />

            <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorCynder,
                ]}
              >
                Performance Insights
              </Text>
            </View>

            <ScrollView
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              horizontal
              showsHorizontalScrollIndicator={false}
              overScrollMode={'never'}
            >
              <View style={[Styles.margin16, Styles.rowCenter]}>
                {FUNDS_CATEGORY.map((item, index) => {
                  const is_selected = item.id == selectedFund;
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      key={index}
                      onPress={() => _handleFundCategory(item.id)}
                      style={[
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical8,
                        Styles.borderRadius32,
                        Styles.borderWidth2,
                        index != FUNDS_CATEGORY.length - 1 && [Styles.marginRight8],
                        is_selected
                          ? [Styles.borderColorPrimary, { backgroundColor: '#DFEDFF6E' }]
                          : [Styles.borderColorWhite, { backgroundColor: '#FFFFFF6E' }],
                      ]}
                    >
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.fontSize12,
                          Styles.colorChineseBlack,
                          Styles.borderBottomColorPrimary,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            {selectedFund === null && (
              <LineChartSummaryCard
                title="AUM Growth Trend"
                data={CHART_DATA}
                summarySegments={[
                  { text: 'Your AUM grew by ' },
                  { text: '₹80L', bold: true },
                  { text: ' in July, driven by equity inflows.' },
                ]}
              />
            )}
            {selectedFund === 1 && (
              <PerformanceChartCard
                title="Client Acquisition"
                summarySegments={[
                  { text: '70%', bold: true },
                  { text: ' of new clients from referrals.' },
                ]}
              />
            )}
            {selectedFund === 2 && (
              <PerformanceChartCard
                title="SIP Book Performance"
                summarySegments={[
                  { text: 'SIP book increased by ' },
                  { text: '₹12.4L', bold: true },
                  { text: ' this month, ' },
                  { text: '70%', bold: true },
                  { text: ' from equity funds.' },
                ]}
              />
            )}
            {selectedFund === 3 && (
              <LineChartSummaryCard
                title="Revenue Summary"
                data={CHART_DATA}
                summarySegments={[
                  { text: '16%', bold: true },
                  { text: ' increase in YTD revenue' },
                ]}
              />
            )}
            <View style= {{marginTop: 100}}/>
          </ImageBackground>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
