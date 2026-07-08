/* File : fund-detail.tsx
 * Description : fund detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { HeaderTab, Tabs } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import LineAreaChart from '../../Components/Charts/line-chart';
import Accordion from 'react-native-collapsible/Accordion';
import { ScreenLoader, SliderComponent } from '../../Components/Other';
import { _formatAmount, _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../../Components/Buttons';
import { FundDetailModal } from '../../Components/Modals';
import { scaleWidth } from '../../../Helper/responsive';
import { Service } from '../../../Service';

const CHART_DATA = [
  { value: 12 },
  { value: 22 },
  { value: 18 },
  { value: 28 },
  { value: 25 },
  { value: 32 },
  { value: 27 },
];

const CHART_YEAR = [
  {
    id: 1,
    name: '3M',
  },
  {
    id: 2,
    name: '6M',
  },
  {
    id: 3,
    name: '1Y',
  },
  {
    id: 4,
    name: '3Y',
  },
  {
    id: 5,
    name: '5Y',
  },
  {
    id: 6,
    name: 'All',
  },
];

const OVERVIEW = [
  {
    title: 'Overview',
    context: [
      {
        nav_value: '₹215.79',
      },
      {
        fund_size: '₹7,920 Cr',
      },
      {
        min_sip: '₹1,000',
      },
      {
        min_lumpsum: '₹5,000',
      },
    ],
  },
];

const CALCULATOR_SECTIONS = [{}];

const FUND_CHARGE_SECTIONS = [{}];

const FUND_MANAGEMENT_SECTIONS = [{}];

const FUND_HOUSE_SECTIONS = [{}];

const TABS = [
  {
    id: 1,
    name: 'Equity 90%',
  },
  {
    id: 2,
    name: 'Debt & Cash 10%',
  },
];

const CALCULATOR_TABS = [
  {
    id: 1,
    name: 'Monthly SIP',
  },
  {
    id: 2,
    name: 'Lumpsum',
  },
];

export default function MfDetail(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const scrollRef = useRef<ScrollView>(null);

  const route = useRoute();
  const { id } = route.params as { id: number };

  const [fundData, setFundData] = useState<any>(null);
  const [screenLoading, setScreenLoading] = useState<boolean>(true);
  const [absolutereturn, setAbsoluteReturn] = useState<boolean>(false);
  const [selectedYear, setSelectedYear] = useState<string>('1');
  const [activeSections, setActiveSections] = useState<any>([]);

  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [selectedReturnsId, setSelectedReturnsId] = useState<number>(1);

  const [isAllocation, setIsAllocation] = useState<boolean>(true);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [calculatorActiveSections, setCalculatorActiveSections] = useState<any>([]);
  const [sliderValue, setSliderValue] = useState<number>(1000);
  const [calculateYearId, setCalculateYearId] = useState<number>(1);

  const [fundChargeActiveSections, setFundChargeActiveSections] = useState<any>([]);
  const [fundMangActiveSections, setFundMangActiveSections] = useState<any>([]);
  const [fundHouseActiveSections, setFundHouseActiveSections] = useState<any>([]);
  const [fundDetailModalStatus, setFundDetailModalStatus] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      setActiveSections([0]);
      setCalculatorActiveSections([0]);
      setFundChargeActiveSections([0]);
      setFundMangActiveSections([0]);
      setFundHouseActiveSections([0]);
    }, []),
  );
  // Fetch fund detail on mount
  useEffect(() => {
    _getFundDetail(id);
  }, []);

  // default the calculator year to the first available period once data loads
  useEffect(() => {
    const firstPeriod = fundData?.returns_for_calculation?.[0]?.period_number;
    if (firstPeriod != null) {
      setCalculateYearId(Number(firstPeriod));
    }
  }, [fundData]);

  // Function - handle tab
  function _handleTabs(type: number, id: number) {
    if (type == 1) {
      setSelectedReturnsId(id);
    } else {
      setSelectedTabId(id);
    }
  }

  //Function to select the year
  const _handleSelectYear = (id: number) => {
    setSelectedYear(id);
  };

  function _handleChangeValue(value: number) {
    setSliderValue(value);
  }

  //Function to handle the change in slider
  const _handleSlider = (value: number) => {
    setSliderValue(value);
  };

  //Function to select the year
  const _handleSelectCalculateYear = (id: number) => {
    setCalculateYearId(id);
  };

  //Function to handle the fund management detail
  const _handleFundMangDetail = (id: number) => {
    console.log('id:', id);

    setFundDetailModalStatus(true);
  };

  // handle secondary button
  const _handleLumpsum = () => {
    navigation.navigate('invest', {
      goalType: 'GOAL',
      invest_more_flow: 'lumpsum',
    });
  };

  //Function to handle the primary button
  const _handleSip = () => {
    navigation.navigate('invest', {
      goalType: 'GOAL',
      invest_more_flow: 'sip',
    });
  };

  // Function - handle accordion scroll
  const _handleAccordion = (type: number, index: number, is_active: boolean) => {
    if (is_active == false) {
      if (type == 1) {
        setActiveSections([index]);
      } else if (type == 2) {
        setCalculatorActiveSections([index]);
      } else if (type == 3) {
        setFundChargeActiveSections([index]);
      } else if (type == 4) {
        setFundMangActiveSections([index]);
      } else if (type == 5) {
        setFundHouseActiveSections([index]);
      }
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      if (type == 1) {
        setActiveSections([]);
      } else if (type == 2) {
        setCalculatorActiveSections([]);
      } else if (type == 3) {
        setFundChargeActiveSections([]);
      } else if (type == 4) {
        setFundMangActiveSections([]);
      } else if (type == 5) {
        setFundHouseActiveSections([]);
      }
    }
  };

  // Function - api to get the fund detail
  async function _getFundDetail(mf_id: number) {
    const get = false;
    const api = 'product/mf/detail';
    const params = {
      mf_id: mf_id,
      isin: '',
      filter_type: null,
    };

    try {
      const response = await Service(get, api, params, null);
      console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

      if (response.status_code == 200) {
        setFundData(response.data);
      } else if (response.status_code == 400) {
        // handle not-found / bad request
      }
    } catch (err) {
      console.log('Something went wrong while fetching dashboard data. ', err);
    } finally {
      setScreenLoading(false);
    }
  }

  //Inline component
  const OverViewDetail = (props: GoalDetailsProps) => {
    return (
      <View style={[Styles.paddingTop16]}>
        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.rubikRegular,
            Styles.colorIronSideGrey,
          ]}
        >
          {props.title}
        </Text>
        <View>
          <Text
            style={[
              Styles.fontSize12,
              props.is_right == true && Styles.textAlignRight,
              Styles.lineHeight20,
              Styles.rubikMedium,
              Styles.colorCynder,
            ]}
          >
            {props.value}
          </Text>
        </View>
      </View>
    );
  };

  // render header
  const _renderOverviewHeader = (content: any, index: number, is_active: boolean) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(1, index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorCynder,
            ]}
          >
            {content.title}
          </Text>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // render content
  const _renderOverViewContent = (content: any) => {
    console.log('content', content);
    return (
      <View style={[Styles.flexOne, Styles.rowSpaceCenter]}>
        <View style={[Styles.flexOne]}>
          <OverViewDetail
            title={`NAV (${fundData?.nav_date ?? ''})`}
            value={`₹${Number(fundData?.nav ?? 0).toFixed(2)}`}
          />
          <OverViewDetail
            title={'Min. SIP'}
            value={`₹${fundData?.min_investment?.min_invest_sip ?? ''}`}
          />
        </View>
        <View style={[Styles.alignItemsFlexEnd, Styles.marginTop16]}>
          <OverViewDetail
            title={'Fund Size'}
            value={`₹${fundData?.fund_size ?? ''}`}
            is_right={true}
          />
          <OverViewDetail
            title={'Min. Lumpsum'}
            value={`₹${fundData?.min_lumpsum ?? ''}`}
            is_right={true}
          />
        </View>
      </View>
    );
  };

  // render header calculator
  const _renderCalculatorHeader = (content: any, index: number, is_active: boolean) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(2, index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorCynder,
            ]}
          >
            Returns Calculator
          </Text>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // render content calculator
  const _renderCalculatorContent = (content: any) => {
    console.log('content:', content);

    return (
      <View style={[]}>
        <View style={[Styles.marginTop24]}>
          <Tabs
            type={2}
            data={CALCULATOR_TABS}
            selectedId={selectedReturnsId}
            onSelect={(id) => _handleTabs(1, id)}
          />
        </View>

        <View style={[Styles.marginTop16]}>
          <View style={[Styles.row, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              Select amount
            </Text>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorPrimary,
                ]}
              >
                ₹{_formatToRupees(sliderValue)}{' '}
              </Text>
              {selectedReturnsId == 1 ? 'per month' : 'One time'}
            </Text>
          </View>
          <SliderComponent
            type={1}
            isMarginLeft8={true}
            value={sliderValue}
            step={100}
            onValueChange={_handleSlider}
            onValueVaries={_handleChangeValue}
            slider_height={4}
            slider_width={CONSTANTS.Width307}
            min={100}
            max={20000}
          />
          <View style={[Styles.marginTopMinus8]}>
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
              ]}
            >
              {selectedReturnsId == 1 ? 'Min. SIP amount: ' : 'Min.Lumpsum amount: '}
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight12,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                ]}
              >
                ₹
                {selectedReturnsId == 1
                  ? _formatToRupees(fundData?.min_investment?.min_invest_sip)
                  : _formatToRupees(fundData?.min_lumpsum)}
              </Text>
            </Text>
          </View>

          <View
            style={[
              Styles.marginTop16,
              Styles.rowCenter,
              Styles.spaceBetween,
              Styles.alignItemsCenter,
            ]}
          >
            <View style={[Styles.width118]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Over the past
              </Text>
            </View>
            <View style={[Styles.rowCenter, Styles.flexWrap]}>
              {fundData?.returns_for_calculation?.map((item: any, index: number) => {
                const is_selected = Number(item.period_number) == calculateYearId;
                return (
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    key={index}
                    style={[
                      Styles.paddingHorizontal12,
                      Styles.paddingVertical2,
                      Styles.marginBottom8,
                      index != (fundData?.returns_for_calculation?.length ?? 0) - 1 &&
                        Styles.marginRight8, // adding marginRight except for last item
                      is_selected
                        ? [
                            Styles.borderWidth1,
                            Styles.borderColorPrimary,
                            Styles.borderRadius16,
                            Styles.backgroundColorLightLavendar,
                          ]
                        : [
                            Styles.borderWidth1,
                            Styles.borderColorWhite,
                            Styles.borderRadius16,
                            Styles.backgroundColorWhiteOpacity10,
                          ],
                    ]}
                    onPress={() => _handleSelectCalculateYear(Number(item.period_number))}
                  >
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        { letterSpacing: 0.1 },
                      ]}
                    >
                      {item.period}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View
            style={[
              Styles.marginTop16,
              Styles.borderWidth2,
              Styles.borderRadius8,
              Styles.borderColorWhite,
              Styles.backgroundColorWhiteOpacity10,
              Styles.padding12,
            ]}
          >
            {(() => {
              // selected period return (annual %) from the API, e.g. 14.2967
              const selected = fundData?.returns_for_calculation?.find(
                (r: any) => Number(r.period_number) === calculateYearId,
              );
              const annualReturn = selected?.fund != null ? Number(selected.fund) / 100 : 0.1;
              const months = calculateYearId; // period_number is in months (12 / 36 / 60)
              const years = months / 12;
              const p = sliderValue;

              let totalInvested = 0;
              let futureValue = 0;
              if (selectedReturnsId === 1) {
                // SIP - future value of a monthly investment
                const monthlyRate = annualReturn / 12;
                futureValue =
                  p * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
                totalInvested = p * months;
              } else {
                // Lumpsum - future value of a one-time investment
                futureValue = p * Math.pow(1 + annualReturn, years);
                totalInvested = p;
              }
              const pctGain =
                totalInvested > 0 ? ((futureValue - totalInvested) / totalInvested) * 100 : 0;

              return (
                <>
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Total Investment of{' '}
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight16,
                        Styles.rubikMedium,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      ₹{_formatToRupees(Math.round(totalInvested))}
                    </Text>
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorSeaGreen,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.rubikMedium,
                        Styles.colorPrimary,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.fontSize16,
                          Styles.lineHeight24,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        Would have become{' '}
                      </Text>
                      ₹{_formatToRupees(Math.round(futureValue))}{' '}
                    </Text>
                    ({pctGain >= 0 ? '+' : ''}
                    {pctGain.toFixed(0)}%)
                  </Text>
                </>
              );
            })()}
          </View>
        </View>
      </View>
    );
  };

  // render header fund charge
  const _renderFundChargeHeader = (content: any, index: number, is_active: boolean) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(3, index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorCynder,
            ]}
          >
            Fund Charges & Fees
          </Text>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };
  // render content fund charge
  const _renderFundChargeContent = (content: any) => {
    console.log('content:', content);

    return (
      <View style={[Styles.paddingTop16]}>
        <>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            Expense ratio (Inclusive of GST)
          </Text>
          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.rubikRegular,
              Styles.colorCynder,
            ]}
          >
            {fundData?.expense_ratio ?? '-'}
          </Text>
        </>

        <View style={[Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            Stamp duty
          </Text>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight20,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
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
              {fundData?.stamp_duty}{' '}
            </Text>
            (from 1 July 2020)
          </Text>
        </View>

        <View style={[Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            Exit load
          </Text>
          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.rubikRegular,
              Styles.colorCynder,
            ]}
          >
            {fundData?.exit_load}
          </Text>
        </View>
      </View>
    );
  };

  // render header fund management
  const _renderFundMangHeader = (content: any, index: number, is_active: boolean) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(4, index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorCynder,
            ]}
          >
            Fund Management
          </Text>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // render content. fund management
  const _renderFundMangContent = () => {
    return (
      <>
        {fundData?.fund_manager?.map((item: any, index: number) => {
          return (
            <View
              key={index}
              style={[
                Styles.rowCenter,
                Styles.spaceBetween,
                Styles.paddingTop16,
                Styles.alignItemsCenter,
              ]}
            >
              <View style={[Styles.flexOne]}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorCynder,
                  ]}
                >
                  {item.name}
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.marginTop4,
                  ]}
                >
                  {item.designation}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleFundMangDetail(item.person_id)}
              >
                <Text
                  style={[
                    Styles.rubikMedium,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  View details
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </>
    );
  };

  // render header fund management
  const _renderFundHouseHeader = (content: any, index: number, is_active: boolean) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(5, index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorCynder,
            ]}
          >
            About Fundhouse
          </Text>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // render content. fund management
  const _renderFundHouseContent = () => {
    console.log('risk value =>', fundData?.risk, '| risk_image =>', fundData?.risk_image);
    return (
      <>
        <View style={[Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            Date of incorporation
          </Text>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight20,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              {fundData?.date_of_inc}
            </Text>
          </Text>
        </View>
        <View style={[Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            About {fundData?.fund_house_name}
          </Text>

          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorCynder,
            ]}
          >
            {fundData?.fund_house_description}
          </Text>
        </View>

        <View
          style={[
            Styles.marginTop24,
            Styles.padding16,
            Styles.borderWidth1,
            Styles.borderRadius8,
            Styles.borderColorWhite,
            Styles.backgroundColorWhiteOpacity30,
          ]}
        >
          <Text
            style={[Styles.fontSize12, Styles.lineHeight16, Styles.rubikMedium, Styles.colorCynder]}
          >
            Measured Risk Level
          </Text>

          <View style={[Styles.alignItemsCenter, Styles.marginVertical8]}>
            <Image
              source={{ uri: fundData?.risk_image }}
              resizeMode={'contain'}
              style={[Styles.Width56, Styles.height28, Styles.marginBottom4]}
            />
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.rubikRegular,
                Styles.colorRed,
                Styles.textAlignCenter,
              ]}
            >
              {fundData?.risk} Risk
            </Text>
          </View>

          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight14,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            Risk level is based on portfolio and regulations. Higher risk may mean higher returns
            and volatility.
          </Text>
        </View>
      </>
    );
  };
  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <HeaderTab
              navigationEnabled={true}
              type={1}
              screen_name={'Fund Details'}
              icon={false}
            />
          </View>

          {screenLoading ? (
            <View style={[Styles.flexOne, Styles.center]}>
              <ScreenLoader type={2} />
            </View>
          ) : (
            <>
              <ScrollView
                ref={scrollRef}
                style={[Styles.flexOne]}
                keyboardShouldPersistTaps={'always'}
                bounces={false}
                showsVerticalScrollIndicator={false}
                overScrollMode={'never'}
              >
                <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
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
                    <Image
                      source={{ uri: fundData?.image }}
                      resizeMode={'contain'}
                      style={[Styles.heightWidth32]}
                    />
                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                      <View>
                        <Text
                          style={[
                            Styles.rubicMedium,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorCynder,
                          ]}
                        >
                          {fundData?.scheme_name}
                        </Text>
                        <View style={[Styles.rowCenter]}>
                          <Text
                            style={[
                              Styles.rubicRegualr,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorIronSideGrey,
                            ]}
                          >
                            {
                              fundData?.properties?.find((p: any) => p.key === 'asset_category')
                                ?.value
                            }
                          </Text>

                          <View
                            style={[
                              Styles.heightWidth6,
                              Styles.borderRadius20,
                              Styles.backgroundColorGainsboro,
                              Styles.marginLeft5,
                              Styles.marginRight5,
                            ]}
                          />

                          <Text
                            style={[
                              Styles.rubicRegualr,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorIronSideGrey,
                            ]}
                          >
                            {
                              fundData?.properties?.find((p: any) => p.key === 'asset_sub_category')
                                ?.value
                            }
                          </Text>

                          <View
                            style={[
                              Styles.heightWidth6,
                              Styles.borderRadius20,
                              Styles.backgroundColorGainsboro,
                              Styles.marginLeft5,
                              Styles.marginRight5,
                            ]}
                          />
                          {fundData?.rating != '-' && (
                            <View style={[Styles.rowCenter]}>
                              <Text
                                style={[
                                  Styles.rubicRegualr,
                                  Styles.fontSize12,
                                  Styles.lineHeight16,
                                  Styles.colorIronSideGrey,
                                ]}
                              >
                                {fundData?.rating}
                              </Text>

                              <Icon
                                name="star"
                                size={CONSTANTS.Width10}
                                color={COLORS.PRIMARY_COLOR}
                                style={[Styles.marginLeft1]}
                              />
                            </View>
                          )}

                          <View
                            style={[
                              Styles.heightWidth6,
                              Styles.borderRadius20,
                              Styles.backgroundColorGainsboro,
                              Styles.marginLeft5,
                              Styles.marginRight5,
                            ]}
                          />

                          <Image
                            source={
                              fundData?.risk_indicator
                                ? { uri: fundData?.risk_indicator }
                                : Images.risk
                            }
                            resizeMode={'contain'}
                            style={[Styles.heightWidth16]}
                          />
                        </View>
                      </View>
                    </View>

                    <View
                      style={[
                        Styles.marginTop24,
                        Styles.rowCenter,
                        Styles.spaceBetween,
                        Styles.marginBottom8,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.fontSize16,
                          Styles.lineHeight24,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        Performance
                      </Text>

                      <View style={[Styles.rowCenter]}>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          onPress={() => setAbsoluteReturn(!absolutereturn)}
                        >
                          <Icon
                            name={absolutereturn ? 'selected-square-2' : 'unselect-square'}
                            size={CONSTANTS.Width16}
                            color={absolutereturn ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                            style={[Styles.marginRight4]}
                          />
                        </TouchableOpacity>
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight24,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          Absolute returns
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      {fundData?.returns_percentage}%
                    </Text>
                    <View style={[Styles.rowCenter, Styles.marginTop8]}>
                      <Text
                        style={[
                          Styles.fontSize16,
                          Styles.lineHeight24,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        1D{' '}
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize16,
                          Styles.lineHeight24,
                          Styles.rubikMedium,
                          fundData?.one_day_return_percentage >= 0
                            ? Styles.colorSeaGreen
                            : Styles.colorLavaRed,
                        ]}
                      >
                        {/* <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.rubikMedium,
                        fund?.one_day_return_percentage >= 0 ? Styles.colorSeaGreen : Styles.colorLavaRed,
                      ]}
                    >
                      {fund?.one_day_return_percentage >= 0 ? '+' : '-'}
                    </Text> */}
                        {fundData?.one_day_return_percentage}%
                      </Text>
                    </View>

                    <View style={[]}>
                      <LineAreaChart
                        data={CHART_DATA}
                        lineColor="#1877F2"
                        width={scaleWidth(290)}
                        pointer_value_clr="2E8E63"
                        type={2}
                      />
                    </View>

                    <View
                      style={[
                        Styles.width288,
                        Styles.backgroundColorWhiteOpacity30,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical4,
                        Styles.borderWidth1,
                        Styles.row,
                        Styles.borderColorWhite,
                        Styles.borderRadius8,
                      ]}
                    >
                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={[Styles.rowCenter]}
                        style={[
                          Styles.backgroundColorWhiteOpacity43,
                          Styles.borderRadius8,
                          Styles.padding4,
                          Styles.borderWidth1,
                          Styles.borderColorWhite,
                        ]}
                      >
                        {CHART_YEAR.map((item, index) => {
                          const is_selected = item.id == selectedYear;
                          return (
                            <TouchableOpacity
                              activeOpacity={CONSTANTS.activeOpacity}
                              key={index}
                              style={[
                                Styles.paddingHorizontal14,
                                Styles.paddingVertical4,
                                is_selected && [
                                  Styles.borderWidth1,
                                  Styles.borderColorPrimary,
                                  Styles.borderRadius4,
                                ],
                              ]}
                              onPress={() => _handleSelectYear(item.id)}
                            >
                              <Text
                                style={[
                                  Styles.fontSize10,
                                  Styles.lineHeight16,
                                  Styles.rubikRegular,
                                  Styles.colorCynder,
                                ]}
                              >
                                {item.name}
                              </Text>
                            </TouchableOpacity>
                          );
                        })}
                      </ScrollView>
                    </View>
                  </View>

                  <View style={[Styles.marginBottom24]}>
                    <Accordion
                      activeSections={activeSections}
                      sections={OVERVIEW}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderOverviewHeader}
                      renderContent={_renderOverViewContent}
                    />
                  </View>

                  <View style={[Styles.height1, Styles.backgroundColorPureWhite]} />

                  <View style={[Styles.marginTop24]}>
                    <Tabs
                      type={3}
                      data={TABS}
                      selectedId={selectedTabId}
                      onSelect={(id) => _handleTabs(2, id)}
                    />
                  </View>

                  {selectedTabId == 1 ? (
                    <View>
                      <View style={[Styles.marginTop12, Styles.row, Styles.spaceBetween]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          Holdings
                        </Text>
                        <View style={[Styles.row]}>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.rubikRegular,
                              Styles.colorPrimary,
                            ]}
                          >
                            {isAllocation == true ? 'Allocation' : 'Sector'}
                          </Text>
                          <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => setIsAllocation(!isAllocation)}
                          >
                            <Icon
                              name="upside-down"
                              size={CONSTANTS.Width16}
                              color={COLORS.PRIMARY_COLOR}
                              style={[Styles.marginLeft6]}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                      <View style={[Styles.paddingTop16]}>
                        {fundData?.holdings
                          ?.filter((item: any) => item.asset_category === 'Equity')
                          .slice(0, showAll ? undefined : 10)
                          .map((item: any, index: number) => {
                            return (
                              <View
                                style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}
                                key={index}
                              >
                                <View style={[Styles.width174]}>
                                  <Text
                                    style={[
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.rubikRegular,
                                      Styles.colorCynder,
                                    ]}
                                  >
                                    {item.name}
                                  </Text>
                                </View>
                                <View style={[]}>
                                  <Text
                                    style={[
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.rubikRegular,
                                      Styles.colorCynder,
                                    ]}
                                  >
                                    {isAllocation == true
                                      ? `${Number(item.asset_percentage ?? 0).toFixed(2)}%`
                                      : item.asset_category}
                                  </Text>
                                </View>
                              </View>
                            );
                          })}
                        {(fundData?.holdings?.filter(
                          (item: any) => item.asset_category === 'Equity',
                        ).length ?? 0) > 10 && (
                          <TouchableOpacity
                            onPress={() => setShowAll(!showAll)}
                            style={[Styles.alignItemsFlexEnd, Styles.marginTop10]}
                          >
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikRegular,
                                Styles.colorPrimary,
                              ]}
                            >
                              {showAll ? 'Show Less' : 'Show More'}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  ) : (
                    <View style={[Styles.paddingTop16]}>
                      {fundData?.holdings
                        ?.filter((item: any) => item.asset_category !== 'Equity')
                        .map((item: any, index: number) => {
                          return (
                            <View
                              style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}
                              key={index}
                            >
                              <View style={[Styles.width174]}>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight16,
                                    Styles.rubikRegular,
                                    Styles.colorCynder,
                                  ]}
                                >
                                  {item.name}
                                </Text>
                              </View>
                              <View style={[]}>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight16,
                                    Styles.rubikRegular,
                                    Styles.colorCynder,
                                  ]}
                                >
                                  {isAllocation == true
                                    ? `${Number(item.asset_percentage ?? 0).toFixed(2)}%`
                                    : item.asset_category}
                                </Text>
                              </View>
                            </View>
                          );
                        })}
                    </View>
                  )}

                  <View
                    style={[
                      Styles.height1,
                      Styles.backgroundColorPureWhite,
                      Styles.marginBottom24,
                      Styles.marginTop12,
                    ]}
                  />

                  <View style={[Styles.marginBottom24]}>
                    <Accordion
                      activeSections={calculatorActiveSections}
                      sections={CALCULATOR_SECTIONS}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderCalculatorHeader}
                      renderContent={_renderCalculatorContent}
                    />
                  </View>
                  <View
                    style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginBottom24]}
                  />

                  <View style={[Styles.marginBottom24]}>
                    <Accordion
                      activeSections={fundChargeActiveSections}
                      sections={FUND_CHARGE_SECTIONS}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderFundChargeHeader}
                      renderContent={_renderFundChargeContent}
                    />
                  </View>

                  <View
                    style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginBottom24]}
                  />

                  <View style={[Styles.marginBottom24]}>
                    <Accordion
                      activeSections={fundMangActiveSections}
                      sections={FUND_MANAGEMENT_SECTIONS}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderFundMangHeader}
                      renderContent={_renderFundMangContent}
                    />
                  </View>

                  <View
                    style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginBottom24]}
                  />

                  <View style={[Styles.marginBottom24, Styles.marginBottom32]}>
                    <Accordion
                      activeSections={fundHouseActiveSections}
                      sections={FUND_HOUSE_SECTIONS}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderFundHouseHeader}
                      renderContent={_renderFundHouseContent}
                    />
                  </View>
                </View>
              </ScrollView>

              <View
                style={[
                  Styles.paddingTop10,
                  Styles.paddingBottom16,
                  Styles.borderTopLeftRadius12,
                  Styles.borderTopRightRadius12,
                  Styles.paddingHorizontal16,
                  Styles.backgroundColorPureWhite,
                ]}
              >
                <PrimaryButton
                  disabled={false}
                  is_both={true}
                  is_regular={true}
                  onPressSec={() => _handleLumpsum()}
                  onPress={() => _handleSip()}
                  secLabel={'Lumpsum'}
                  primaryLabel={'SIP'}
                />
              </View>
            </>
          )}
        </ImageBackground>
      </View>
      {fundDetailModalStatus && (
        <FundDetailModal
          show={fundDetailModalStatus}
          onClose={() => setFundDetailModalStatus(false)}
        />
      )}
    </SafeAreaView>
  );
}
