/* File : portfolio-detail.tsx
 * Description : portfolio detail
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
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import LineAreaChart from '../../Components/Charts/line-chart';
import { scaleWidth } from '../../../Helper/responsive';
import { SliderComponent } from '../../Components/Other';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

// Define the type for component props
type PortfolioDetailProps = {
  data: object;
  goalType: string;
};

const CHART_DATA = [
  { value: 12, yName: 'Jun 1', showLabel: true },
  { value: 14, yName: 'Jun 7', showLabel: false },
  { value: 15, yName: 'Jun 14', showLabel: false },
  { value: 18, yName: 'Jun 21', showLabel: false },
  { value: 20, yName: 'Jun 28', showLabel: false },
  { value: 22, yName: 'Jul 5', showLabel: false },
  { value: 24, yName: 'Jul 12', showLabel: false },
  { value: 23, yName: 'Jul 19', showLabel: false },
  { value: 25, yName: 'Jul 26', showLabel: false },
  { value: 18, yName: 'Aug 2', showLabel: true },
  { value: 20, yName: 'Aug 9', showLabel: false },
  { value: 22, yName: 'Aug 16', showLabel: false },
  { value: 21, yName: 'Aug 23', showLabel: false },
  { value: 23, yName: 'Aug 30', showLabel: false },
  { value: 28, yName: 'Sep 6', showLabel: true },
  { value: 26, yName: 'Sep 13', showLabel: false },
  { value: 27, yName: 'Sep 20', showLabel: false },
  { value: 29, yName: 'Sep 27', showLabel: false },
  { value: 25, yName: 'Oct 4', showLabel: true },
  { value: 27, yName: 'Oct 11', showLabel: false },
  { value: 29, yName: 'Oct 18', showLabel: false },
  { value: 30, yName: 'Oct 25', showLabel: false },
  { value: 32, yName: 'Nov 1', showLabel: true },
  { value: 34, yName: 'Nov 8', showLabel: false },
  { value: 33, yName: 'Nov 15', showLabel: false },
  { value: 35, yName: 'Nov 22', showLabel: false },
  { value: 36, yName: 'Nov 29', showLabel: false },
  { value: 27, yName: 'Dec 6', showLabel: true },
  { value: 28, yName: 'Dec 13', showLabel: false },
  { value: 30, yName: 'Dec 20', showLabel: false },
  { value: 32, yName: 'Dec 27', showLabel: false },
];

const INVESTMENT_SUMMARY = [
  {
    id: 1,
    fund_name: 'Nippon india',
    weightage: '25%',
    current_value: '₹35,000',
  },
  {
    id: 2,
    fund_name: 'Dixon Technologies Ltd.',
    weightage: '20%',
    current_value: '₹21,000',
  },
  {
    id: 3,
    fund_name: 'Tata Consultancy Services',
    weightage: '18%',
    current_value: '₹15,120',
  },
  {
    id: 4,
    fund_name: 'Infosys Ltd',
    weightage: '17%',
    current_value: '₹11,694.3',
  },
  {
    id: 5,
    fund_name: 'Reliance Industries Ltd.',
    weightage: '12%',
    current_value: '₹6,853.884',
  },
  {
    id: 6,
    fund_name: 'Divi Laboratories Ltd.',
    weightage: '8%',
    current_value: '₹4,352.985',
  },
];
const PortfolioDetail: React.FC = (props: PortfolioDetailProps) => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [sliderValue, setSliderValue] = useState<number>(100);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the change in slider
  const _handleSlider = (value: number) => {
    setSliderValue(value);
  };

  function _handleChangeValue(value: number) {
    setSliderValue(value);
  }

  //Function to handle the withdraw
  const _handleWithdraw = () => {
    navigation.navigate('withdraw');
  };

  //Function to handle the invest more
  const _handleInvestMore = () => {
    navigation.navigate('invest', {
      goalType: 'GOAL',
      invest_more_flow: 'invest-more',
    });
  };

  //Function to handle the switch fund
  const _handleSwitchFunds = () => {
    navigation.navigate('switch-funds');
  };

  //Function to handle the swp fund
  const _handleSwp = () => {
    navigation.navigate('swp-detail');
  };

  //INLINE COMPONENT
  const PortfolioInfo = (data: Array) => {
    return (
      <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom8]}>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorIronSideGrey,
          ]}
        >
          {data.title}
        </Text>

        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.rubikMedium,
            Styles.colorCynder,
            data.under_line == true && Styles.dottedUnderlineBlack,
          ]}
        >
          {data.value}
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
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter]}>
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
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Investment details
                </Text>
              </View>
              <View
                style={[
                  Styles.marginTop8,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.padding16,
                  Styles.marginBottom24,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.marginRight12]}>
                  <Image
                    source={Images.house}
                    resizeMode={'contain'}
                    style={[Styles.width32, Styles.height32, Styles.marginRight6]}
                  />
                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight12,
                        Styles.colorCynder,
                        Styles.rubikMedium,
                      ]}
                    >
                      Dream House
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.spaceBetween,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.backgroundColorWhiteOpacity70,
                    Styles.marginTop10,
                    Styles.padding16,
                    Styles.borderRadius12,
                  ]}
                >
                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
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
                        Lac
                      </Text>
                    </Text>
                  </View>

                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Current
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      ₹1.4
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikMedium,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        {' '}
                        Lac
                      </Text>
                    </Text>
                  </View>

                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      XIRR Value
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorSeaGreen,
                      ]}
                    >
                      +40.44%
                    </Text>
                  </View>
                </View>

                <View style={[Styles.marginTop16, Styles.marginBottom24]}>
                  <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.rubikRegular]}>
                    Analyze Your Investment
                  </Text>

                  <View style={[]}>
                    <LineAreaChart
                      data={CHART_DATA}
                      lineColor="#1877F2"
                      pointer_value_clr="#C0573D"
                      width={scaleWidth(290)}
                      type={2}
                    />
                  </View>
                </View>
              </View>

              {props.route.params.goalType == 'FUND' ? (
                <>
                  <View style={[Styles.row, Styles.flexOne]}>
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => _handleSwitchFunds()}
                      style={[
                        Styles.flexOne,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.backgroundColorWhiteOpacity30,
                        Styles.borderRadius16,
                        Styles.padding16,
                        Styles.alignItemsCenter,
                      ]}
                    >
                      <View style={[Styles.rowCenter]}>
                        <Icon
                          name="arrow-transfer"
                          size={CONSTANTS.Width24}
                          style={[Styles.paddingRight10]}
                          color={COLORS.CYNDER}
                        />
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          Switch Funds
                        </Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => _handleSwp()}
                      style={[
                        Styles.flexOne,
                        Styles.marginLeft16,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.backgroundColorWhiteOpacity70,
                        Styles.borderRadius16,
                        Styles.padding16,
                        Styles.alignItemsCenter,
                      ]}
                    >
                      <View style={[Styles.rowCenter]}>
                        <Icon
                          name="bag-timer"
                          size={CONSTANTS.Width24}
                          style={[Styles.paddingRight10]}
                          color={COLORS.CYNDER}
                        />
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          SWP
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>

                  <View
                    style={[
                      Styles.marginTop16,
                      Styles.borderWidth1,
                      Styles.backgroundColorWhiteOpacity70,
                      Styles.borderRadius24,
                      Styles.borderColorWhite,
                      Styles.paddingHorizontal24,
                      Styles.paddingTop24,
                      Styles.paddingBottom16,
                      Styles.marginBottom32,
                    ]}
                  >
                    <PortfolioInfo title={'Current NAV'} value={'₹52.4810'} />
                    <PortfolioInfo title={'Avg NAV'} value={'₹52.62'} />
                    <PortfolioInfo title={'Redeemable units'} value={'1.901'} />
                    <PortfolioInfo
                      title={'Redeem to'}
                      value={'Federal bank - 1432'}
                      under_line={true}
                    />
                    <View
                      style={[Styles.height1, Styles.marginVertical12, Styles.backgroundColorBlack]}
                    />
                    <PortfolioInfo title={'Nominee'} value={'Eva Quintana'} under_line={true} />
                  </View>
                </>
              ) : (
                <>
                  <View
                    style={[
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.borderRadius16,
                      Styles.backgroundColorWhiteOpacity30,
                      Styles.padding12,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.colorCynder,
                        Styles.rubikRegular,
                      ]}
                    >
                      You are{' '}
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight18,
                          Styles.colorCynder,
                          Styles.rubikMedium,
                        ]}
                      >
                        62%
                      </Text>{' '}
                      closer to your goal keep investing to reach your goal of{' '}
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight18,
                          Styles.colorCynder,
                          Styles.rubikMedium,
                        ]}
                      >
                        ₹2,00,000
                      </Text>
                    </Text>

                    <SliderComponent
                      type={2}
                      value={sliderValue}
                      step={100}
                      onValueChange={_handleSlider}
                      onValueVaries={_handleChangeValue}
                      slider_height={8}
                      slider_width={288}
                      min={10}
                      max={200}
                    />
                  </View>

                  <View style={[Styles.paddingTop16]}>
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.colorCynder,
                        Styles.rubikRegular,
                      ]}
                    >
                      Your Investment Summary
                    </Text>

                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.colorIronSideGrey,
                        Styles.rubikRegular,
                      ]}
                    >
                      You are making a lumpsum investment.
                    </Text>

                    <View style={[Styles.row, Styles.flexOne, Styles.paddingTop16]}>
                      <View style={[Styles.flexTwo]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorIronSideGrey,
                            Styles.rubikRegular,
                          ]}
                        >
                          Invested funds
                        </Text>
                      </View>

                      <View style={[Styles.flexOne]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorIronSideGrey,
                            Styles.rubikRegular,
                            Styles.textAlignCenter,
                          ]}
                        >
                          Weightage
                        </Text>
                      </View>

                      <View style={[Styles.flexOne]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorIronSideGrey,
                            Styles.rubikRegular,
                            Styles.textAlignCenter,
                          ]}
                        >
                          Current value
                        </Text>
                      </View>
                    </View>
                  </View>

                  <FlatList
                    data={INVESTMENT_SUMMARY}
                    bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne, Styles.marginBottom24]}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => {
                      return (
                        <View style={[Styles.row, Styles.flexOne, Styles.paddingTop16]}>
                          <View style={[Styles.flexTwo]}>
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorCynder,
                                Styles.rubikRegular,
                              ]}
                            >
                              {item.fund_name}
                            </Text>
                          </View>

                          <View style={[Styles.flexOne]}>
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorCynder,
                                Styles.rubikRegular,
                                Styles.textAlignCenter,
                              ]}
                            >
                              {item.weightage}
                            </Text>
                          </View>

                          <View style={[Styles.flexOne]}>
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorCynder,
                                Styles.rubikRegular,
                                Styles.textAlignCenter,
                              ]}
                            >
                              {item.current_value}
                            </Text>
                          </View>
                        </View>
                      );
                    }}
                  />
                </>
              )}
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={true}
              onPressSec={() => _handleWithdraw()}
              onPress={() => _handleInvestMore()}
              secLabel={'Withdraw'}
              primaryLabel={'Invest more'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default PortfolioDetail;
