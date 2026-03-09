/* File : portfolio.tsx
 * Description : portfolio tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { PlanDetailModal } from '../../Components/Modals';
import { useNavigation } from '@react-navigation/native';
import { PortfolioInvested } from '../../Components/Cards';
import { BarAreaChart } from '../../Components/Charts';
import { Image } from 'react-native';

const PLAN_DETAILS = [
  { id: 1, name: 'New House', amount: '₹27.58 Lac by 2034' },
  { id: 1, name: 'Kids Education', amount: '₹50 Lac by 2040' },
];

const FILTER_ITEMS = [
  {
    id: 1,
    name: 'Absolute returns',
  },
  {
    id: 2,
    name: 'XIRR',
  },
  {
    id: 3,
    name: '1 day change',
  },
];

const FUNDS_LIST = [
  {
    id: 1,
    fund_type: 'GOAL',
    image: Images.house,
    name: 'Dream House',
    invested: '₹1 L',
    current: '₹14,814.90',
    absolute_returns: '+0.54%',
    xirr: '+40.89%',
    one_day_change: '+19.9(+9.90)',
  },
  {
    id: 2,
    fund_type: 'FUND',
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    invested: '₹1,000',
    other: 'SIP',
    current: '₹24,814.90',
    absolute_returns: '+2.54%',
    xirr: '+40.89%',
    one_day_change: '+29.9(+9.90)',
  },
  {
    id: 3,
    fund_type: 'FUND',
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: '₹1,000',
    invested: 'Equity',
    current: '₹1,814.90',
    other: 'External',
    absolute_returns: '+9.54%',
    xirr: '+10.89%',
    one_day_change: '389.9(+9.90)',
  },
  {
    id: 4,
    fund_type: 'FUND',
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: '₹1,000',
    invested: 'Equity',
    current: '₹14,814.90',
    other: 'External',
    absolute_returns: '+0.54%',
    xirr: '+40.89%',
    one_day_change: '+49.9(+9.90)',
  },
  {
    id: 5,
    fund_type: 'FUND',
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: '₹1,000',
    invested: 'Equity',
    current: '₹14,814.90',
    absolute_returns: '+0.54%',
    xirr: '+20.89%',
    one_day_change: '+59.9(+9.90)',
  },
  {
    id: 6,
    fund_type: 'FUND',
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: '₹1,000',
    invested: 'Equity',
    current: '₹14,814.90',
    other: 'SIP',
    absolute_returns: '+0.54%',
    xirr: '+40.89%',
    one_day_change: '+89.9(+9.90)',
  },
];

BAR_GRAPH_DATA = [
  {
    value: 60,
    label: 'Equity',
    frontColor: '#1877F28F',
  },
  {
    value: 20,
    label: 'Debt',
    frontColor: '#0A9F838F',
  },
  {
    value: 20,
    label: 'Hybird',
    frontColor: '#EBD4B88F',
  },
];

export default function Portfolio(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [morePlanDetailStatus, setMorePlanDetailStatus] = useState<boolean>(false);
  const [selectedFilterId, setSelectedFilterId] = useState<number>(1);

  const _handleModalClose = () => {
    setMorePlanDetailStatus(false);
  };

  //Function to handle the filter
  const _handleSelectFilter = (id: number) => {
    setSelectedFilterId(id);
  };

  // handling fund
  const _handleFund = (id: number) => {
    console.log('id :', id);
  };

  //Function to handle the portfolio detail
  const _handlePortfolioDetail = (goal_type: string) => {
    navigation.navigate('portfolio-detail', {
      goalType: goal_type,
    });
  };

  //Function to handle the portfolio withdraw
  const _handleWithdrawDetail = (goal_type: string) => {
    navigation.navigate('withdraw-detail', {
      goalType: goal_type,
    });
  };

  //Function to handle the portfolio invest more
  const _handleInvestMore = (goal_type: string) => {
    navigation.navigate('invest', {
      goalType: goal_type,
      invest_more_flow: 'invest-more',
    });
  };

  //Handle to refresh the investment
  const _handleRefreshInvst = () => {
    console.log('refresh');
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
            <View style={[Styles.padding16, Styles.paddingBottom100]}>
              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Your portfolio
                </Text>

                <Icon
                  name="info"
                  size={CONSTANTS.Width14}
                  color={COLORS.CYNDER}
                  style={[Styles.marginLeft6]}
                />
              </View>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.padding16,
                  Styles.marginBottom24,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Your Portfolio Value
                </Text>

                <View style={[Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize24,
                      Styles.lineHeight32,
                      Styles.rubikSemibold,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹ 1.24
                    <Text
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikSemibold,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Lac
                    </Text>
                  </Text>
                </View>

                <View style={[Styles.paddingTop4, Styles.rowCenter]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    1 day change:{' '}
                  </Text>

                  <Icon
                    name="increase-arrow"
                    size={CONSTANTS.Width16}
                    color={COLORS.SEA_GREEN}
                    style={[Styles.marginLeft6]}
                  />

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorSeaGreen,
                    ]}
                  >
                    +1,230.10 (+24.86%)
                  </Text>
                </View>

                <View
                  style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginVertical8]}
                />

                <View style={[Styles.row, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Invested
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹1{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      L
                    </Text>
                  </Text>
                </View>

                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop10]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Total Returns
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorSeaGreen,
                    ]}
                  >
                    ₹24.8{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      K
                    </Text>
                  </Text>
                </View>
                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop10]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Absolute Returns
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCedarRed,
                    ]}
                  >
                    -₹24.11{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCedarRed,
                      ]}
                    >
                      (-2.43%)
                    </Text>
                  </Text>
                </View>
                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop10]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    XIRR Returns
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCedarRed,
                    ]}
                  >
                    -₹05.25{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCedarRed,
                      ]}
                    >
                      (-0.12%)
                    </Text>
                  </Text>
                </View>

                <View
                  style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginVertical8]}
                />

                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorCynder,
                  ]}
                >
                  Investment Breakdown
                </Text>

                <View style={[Styles.center]}>
                  <BarAreaChart data={BAR_GRAPH_DATA} width={250} bar_width={53} maxValue={100} />
                </View>
              </View>

              <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}>
                <Image
                  source={Images.health}
                  resizeMode={'contain'}
                  style={[Styles.width328, Styles.height112]}
                />
              </TouchableOpacity>

              <View style={[Styles.marginTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Invested Funds
                </Text>

                <View style={[Styles.marginBottom16, Styles.marginTop16]}>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={[Styles.rowCenter]}
                  >
                    {FILTER_ITEMS.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={index}
                          activeOpacity={CONSTANTS.activeOpacity}
                          style={[
                            Styles.borderWidth1,
                            item.id == selectedFilterId
                              ? Styles.borderColorPrimary
                              : Styles.borderColorWhite,
                            item.id == selectedFilterId
                              ? Styles.backgroundColorLightLavendar_OPACITY30
                              : Styles.backgroundColorWhiteOpacity70,
                            Styles.marginRight8,
                            Styles.paddingVertical8,
                            Styles.paddingHorizontal16,
                            Styles.borderRadius32,
                          ]}
                          onPress={() => _handleSelectFilter(item.id)}
                        >
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.lineHeight24,
                              Styles.colorCynder,
                              Styles.rubikRegular,
                            ]}
                          >
                            {item.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>

                <FlatList
                  data={FUNDS_LIST}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                  keyExtractor={(item, i) => `key-${i}`}
                  renderItem={({ item }) => (
                    <PortfolioInvested
                      data={item}
                      onPress={() => _handleFund(item.id)}
                      type={2}
                      selected_filter={selectedFilterId}
                      onPressWithdraw={() => _handleWithdrawDetail(item.fund_type)}
                      onPressDetail={() => _handlePortfolioDetail(item.fund_type)}
                      onPressInvestmore={() => _handleInvestMore(item.fund_type)}
                    />
                  )}
                />
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleRefreshInvst()}
                style={[
                  Styles.marginTop28,
                  Styles.alignSelfCenter,
                  Styles.width212,
                  Styles.rowCenter,
                  Styles.borderWidth1,
                  Styles.borderColorPrimary,
                  Styles.backgroundColorPrimaryOpacity30,
                  Styles.borderRadius12,
                  Styles.paddingHorizontal8,
                  Styles.paddingVertical6,
                ]}
              >
                <Icon
                  name="refresh"
                  size={CONSTANTS.Width24}
                  color={COLORS.CYNDER}
                  style={[Styles.marginRight6]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Refresh external investement
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>

      {morePlanDetailStatus && (
        <PlanDetailModal
          show={morePlanDetailStatus}
          onClose={_handleModalClose}
          // onPressPlanDetail={() => null}
          data={PLAN_DETAILS}
        />
      )}
    </SafeAreaView>
  );
}
