/* File : goal-summary.tsx
 * Description : goal summary
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import { CustomSipDetail, OrderSuccessModal, SipStepUp, WhyBasket } from '../../Components/Modals';

// define types
// navigation.d.ts
export type RootStackParamList = {
  'goal-detail': undefined;
  'goal-summary': {
    goal_data: {
      id: number;
      image: any; // can be require() or { uri: string }
      name: string;
    };
    returnedString?: string;
    investmentAmount?: any;
  };
  'sip-date': {
    initialString: string;
    returnedString?: string;
    investmentAmount?: any;
  };
  'sip-date': { onGoBack: any };
  'basket-details': { type: number };
  'set-sip': { goal_data: any };
  investmentAmount?: any;
};

// define navigation type
// type NavigationType = StackNavigationProp<RootStackParamList>;

type Screen1RouteProp = RouteProp<RootStackParamList, 'Screen1'>;
type Screen1NavProp = StackNavigationProp<RootStackParamList, 'Screen1'>;

// Define the type for component props
type GoalSummaryRouteProps = {
  data: object;
};

type GoalDetailsProps = {
  title: string;
  value: string;
  icon: boolean;
  returnData: any;
};

const SET_UP_PERCENT = [
  { id: 1, name: '5%' },
  { id: 2, name: '10%' },
  { id: 3, name: '15%' },
  { id: 4, name: '20%' },
];

const SET_UP_MONTH = [
  { id: 1, name: '3M' },
  { id: 2, name: '6M' },
  { id: 3, name: '1Y' },
];

const GoalSummary: React.FC = (props: GoalSummaryRouteProps) => {
  const route = useRoute<Screen1RouteProp>();
  const navigation = useNavigation<Screen1NavProp>();
  // const { goal_data } = route.params;
  const { goal_data: _goal_data } = route.params;

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [goalData, setGoalData] = useState<any>(props.route.params?.data);
  const [sipStepUpModalStatus, setSipStepUpModalStatus] = useState<boolean>(false);
  const [customSipModalStatus, setCustomSipModalStatus] = useState<boolean>(false);
  const [whyBasketModalStatus, setWhyBasketModalStatus] = useState<boolean>(false);
  const [editSipDate, setEditSipDate] = useState<string>('9');
  const [suffixes, setSuffixes] = useState<string>('');
  const [receivedString, setReceivedString] = useState<string | null>(null);
  const [lumpsumAmount, setLumpsumAmount] = useState<any | null>(null);
  const [sipAmount, setSipAmount] = useState<any | null>(null);
  const [stepUpMonth, setStepUpMonth] = useState<number>(null);
  const [stepUpPercent, setStepUpPercent] = useState<number>(null);
  const [orderSuccessModalStatus, setOrderSuccessModalStatus] = useState<boolean>(false);

  // listen for data from Screen2
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (route.params && (route.params as any).returnedString) {
        setReceivedString((route.params as any).returnedString);
        setSipAmount((route.params as any).investmentAmount);
        setLumpsumAmount((route.params as any).investmentAmount);
      }
    });
    return unsubscribe;
  }, [navigation, route.params]);

  useEffect(() => {
    setGoalData(props.route.params?.data);
  }, [props.route.params?.data]);

  useEffect(() => {
    _setSuffixesDate(editSipDate);
  }, [editSipDate]);

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    setTimeout(() => {
      setApiLoading(false);
      setOrderSuccessModalStatus(true);
    }, 300);
  }

  //Function to handle the sip date edit button
  const _handleEditButton = () => {
    setEditSipDate(editSipDate);
    navigation.navigate('sip-date', {
      initialString: receivedString != null ? receivedString : editSipDate,
      onGoBack: (editSipDate: string) => {
        setReceivedString(editSipDate);
      },
    });
  };

  const _handleModalClose = () => {
    setSipStepUpModalStatus(false);
  };

  //Function to handle the add step up
  const _handleAddStepUp = (month: number, percent: number) => {
    const step_up_percent = SET_UP_PERCENT.filter((item) => item.id == percent);
    const step_up_month = SET_UP_MONTH.filter((item) => item.id == month);

    setStepUpMonth(step_up_month[0].name);
    setStepUpPercent(step_up_percent[0].name);
    setSipStepUpModalStatus(false);
  };

  //Function to handle the basket details
  const _handleBasketDetails = () => {
    navigation.navigate('basket-details', {
      goal_data: goalData,
      type: 1,
    });
  };

  // function to set the suffixes after the date
  const _setSuffixesDate = (date: string) => {
    if (date == '1' || date == '21') {
      setSuffixes('st');
    } else if (date == '2' || date == '22') {
      setSuffixes('nd');
    } else if (date == '3' || date == '23') {
      setSuffixes('rd');
    } else {
      setSuffixes('th');
    }
  };

  //Function to handle the custom primary button
  const _handleModalPrimary = (type: number) => {
    if (type == 1) {
      setCustomSipModalStatus(false);
      navigation.navigate('set-sip', {
        goal_data: goalData,
        onGoBack: (sip: string, lump: string) => {
          setSipAmount(sip);
          setLumpsumAmount(lump);
        },
      });
    } else if (type == 2) {
      setWhyBasketModalStatus(false);
    } else if (type == 3) {
      setOrderSuccessModalStatus(false);
      navigation.popToTop();
    }
  };

  //Inline component
  const GoalDetail = (props: GoalDetailsProps) => {
    return (
      <View style={[Styles.rowCenter, Styles.spaceBetween]}>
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
        <View style={[Styles.rowCenter]}>
          {props.icon == true && (
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _handleEditButton()}
            >
              <Icon
                name="edit"
                size={CONSTANTS.Width14}
                color={COLORS.BLACK}
                style={[Styles.marginRight4]}
              />
            </TouchableOpacity>
          )}
          <Text
            style={[Styles.fontSize12, Styles.lineHeight20, Styles.rubikMedium, Styles.colorCynder]}
          >
            {props.value}
          </Text>
        </View>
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
              <HeaderTab
                navigationEnabled={true}
                type={1}
                screen_name={'Invest in your goal'}
                icon={false}
              />
              <View
                style={[
                  Styles.marginTop8,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.padding16,
                  Styles.marginBottom16,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.marginRight12]}>
                  <Image
                    source={goalData.image}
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
                      Invest in {goalData.name}
                    </Text>

                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorIronSideGrey,
                        Styles.rubikRegular,
                        Styles.paddingTop8,
                      ]}
                    >
                      Start your journey to the dream house today.
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={[Styles.borderWidth1, Styles.borderColorHookerGreen, Styles.borderRadius20]}
              >
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.marginTop16,
                    Styles.spaceBetween,
                    Styles.flexTwo,
                  ]}
                >
                  <View style={[Styles.rowCenter, Styles.flexOne, Styles.marginRight16]}>
                    <Image
                      source={Images.balance_invest}
                      style={[Styles.height32, Styles.width32, Styles.marginRight6]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      Balanced Investing
                    </Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleBasketDetails()}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight14,
                        Styles.rubikRegular,
                        Styles.colorPrimary,
                        Styles.dottedUnderlinePrimary,
                      ]}
                    >
                      View Detail
                    </Text>
                  </TouchableOpacity>
                </View>

                <View
                  style={[
                    Styles.marginTop8,
                    Styles.flexThree,
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.spaceBetween,
                  ]}
                >
                  <View style={[]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      5Y CAGR
                    </Text>

                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorHookerGreen,
                      ]}
                    >
                      17.10%
                    </Text>
                  </View>

                  <View style={[]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                        Styles.alignSelfCenter,
                      ]}
                    >
                      Best For
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.alignSelfCenter,
                      ]}
                    >
                      10 Year
                    </Text>
                  </View>

                  <View style={[Styles.alignItemsFlexStart]}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Risk
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      Medium
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.paddingTop16,
                    Styles.paddingVertical2,
                    Styles.backgroundColorHookerGreen,
                    Styles.borderBottomLeftRadius20,
                    Styles.borderBottomRightRadius20,
                  ]}
                  onPress={() => setWhyBasketModalStatus(true)}
                >
                  <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>
                    <Text
                      style={[
                        Styles.textAlignCenter,
                        Styles.fontSize10,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorLotionWhite,
                      ]}
                    >
                      Recommended for this goal.{' '}
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight10,
                        Styles.rubikMedium,
                        Styles.colorLotionWhite,
                        Styles.dottedUnderlineWhite,
                      ]}
                    >
                      Why?
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View></View>
              <View style={[Styles.paddingTop20, Styles.paddingHorizontal8]}>
                <GoalDetail title={'Target Amount'} value={'₹50,00,000'} />
              </View>

              <View
                style={[
                  Styles.height1,
                  Styles.marginVertical8,
                  Styles.backgroundColorLightGainsboro,
                ]}
              />

              <View style={[Styles.paddingTop8, Styles.paddingHorizontal8]}>
                <GoalDetail
                  title="SIP Date"
                  value={`${
                    receivedString != null ? receivedString : editSipDate
                  }${suffixes} of every month`}
                  icon
                />
              </View>

              <View
                style={[
                  Styles.height1,
                  Styles.marginVertical8,
                  Styles.backgroundColorLightGainsboro,
                ]}
              />

              <View style={[Styles.paddingTop8, Styles.paddingHorizontal8]}>
                <GoalDetail
                  title={sipAmount == null ? 'Recommended SIP' : 'SIP Amount'}
                  value={sipAmount == null ? '₹10,566/M' : `₹${sipAmount}/M`}
                />
              </View>

              <View
                style={[
                  Styles.height1,
                  Styles.marginVertical8,
                  Styles.backgroundColorLightGainsboro,
                ]}
              />

              {lumpsumAmount != null && (
                <View style={[Styles.paddingTop8, Styles.paddingHorizontal8]}>
                  <GoalDetail
                    title={lumpsumAmount != null ? 'Lumpsum Amount' : 'SIP Amount'}
                    value={lumpsumAmount == null ? '₹10,566/M' : `₹${lumpsumAmount}/M`}
                  />
                  <View
                    style={[
                      Styles.height1,
                      Styles.marginVertical8,
                      Styles.backgroundColorLightGainsboro,
                    ]}
                  />
                </View>
              )}

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={(Styles.width220, Styles.alignItemsCenter)}
                onPress={() => setCustomSipModalStatus(true)}
              >
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                    Styles.marginTop10,
                  ]}
                >
                  Make a custom SIP amount or lumpsum
                </Text>
              </TouchableOpacity>

              {lumpsumAmount == null ? (
                <View
                  style={[
                    Styles.marginTop16,
                    Styles.backgroundColorWhiteOpacity50,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.borderRadius20,
                    Styles.padding16,
                    Styles.marginBottom16,
                  ]}
                >
                  <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight12,
                          Styles.colorCynder,
                          Styles.rubikMedium,
                        ]}
                      >
                        Step-up SIP
                      </Text>

                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight10,
                          (stepUpMonth || stepUpPercent) == null
                            ? Styles.colorIronSideGrey
                            : Styles.colorDarkPrimary,
                          Styles.rubikRegular,
                          Styles.paddingTop8,
                        ]}
                      >
                        {stepUpMonth == null ? (
                          'Auto-increase SIP to boost returns'
                        ) : (
                          <>
                            Increase <Text style={Styles.rubicMedium}>{stepUpPercent}</Text>
                            {` after every ${stepUpMonth}`}
                          </>
                        )}
                      </Text>
                    </View>

                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.borderWidth2,
                        Styles.paddingVertical9,
                        (stepUpMonth || stepUpPercent) == null
                          ? Styles.paddingHorizontal8
                          : Styles.paddingHorizontal14,
                        Styles.borderColorDarkPrimary,
                        Styles.borderRadius32,
                      ]}
                      onPress={() => setSipStepUpModalStatus(true)}
                    >
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight10,
                          Styles.rubikMedium,
                          Styles.colorDarkPrimary,
                        ]}
                      >
                        {(stepUpMonth || stepUpPercent) == null ? 'Add Step-up' : 'Edit'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <View
                  style={[
                    Styles.marginTop16,
                    Styles.backgroundColorWhiteOpacity50,
                    Styles.borderWidth1,
                    Styles.borderColorHookerGreen,
                    Styles.borderRadius20,
                    Styles.padding16,
                    Styles.marginBottom16,
                  ]}
                >
                  <View style={[Styles.rowCenter]}>
                    <Icon
                      name="info"
                      size={CONSTANTS.Width16}
                      color={COLORS.HOOKER_GREEN}
                      style={[Styles.marginRight4]}
                    />
                    <View style={[Styles.marginLeft4, Styles.marginRight8]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorHookerGreen,
                          Styles.rubikRegular,
                        ]}
                      >
                        Good move! Lump sum investments often shorten the time needed to achieve
                        your goal.
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Start Investing'}
            />
          </View>
        </ImageBackground>
      </View>

      {sipStepUpModalStatus && (
        <SipStepUp
          show={sipStepUpModalStatus}
          onClose={_handleModalClose}
          onPress={(month, percent) => _handleAddStepUp(month, percent)}
          step_up_percent={SET_UP_PERCENT}
          step_up_month={SET_UP_MONTH}
        />
      )}

      {customSipModalStatus && (
        <CustomSipDetail
          show={customSipModalStatus}
          onClose={() => setCustomSipModalStatus(false)}
          onSubmit={() => _handleModalPrimary(1)}
        />
      )}

      {whyBasketModalStatus && (
        <WhyBasket
          show={whyBasketModalStatus}
          title={'Why is this basket for you?'}
          content={
            'Suited for medium to long-term investment, this basket offers an evenly balanced growth opportunity with 50% in Equity for high growth, 40% in Debt for stability, and 10% in others as a hedge, it suits investors seeking diversification and steady returns.'
          }
          label={'Understood'}
          onClose={() => setWhyBasketModalStatus(false)}
          onSubmit={() => _handleModalPrimary(2)}
        />
      )}

      {orderSuccessModalStatus && (
        <OrderSuccessModal
          show={orderSuccessModalStatus}
          btnType={1}
          image_type={1}
          content={'Order Placed Successfully'}
          message={
            'Your order has been confirmed. You will receive a confirmation email shortly with tracking details.'
          }
          label="Create Mandate"
          onClose={() => setOrderSuccessModalStatus(false)}
          onPress={() => _handleModalPrimary(3)}
        />
      )}
    </SafeAreaView>
  );
};

export default GoalSummary;
