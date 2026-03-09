/* File : invest.tsx
 * Description : invest
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../../Components/Buttons';
import { OrderSuccessModal, OtpInputTextModal, SipStepUp } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

// Define the type for component props
type InvestMoreProps = {
  invest_more_flow?: string;
  goalType: string;
};

const AMOUNT_VALUE = [
  {
    id: 1,
    name: '5000',
  },
  {
    id: 2,
    name: '10000',
  },
  {
    id: 3,
    name: '20000',
  },
];

const SIP_AMOUNT_VALUE = [
  {
    id: 1,
    name: '500',
  },
  {
    id: 2,
    name: '1000',
  },
  {
    id: 3,
    name: '2000',
  },
];

const SET_UP_PERCENT = [
  { id: 1, name: '5%' },
  { id: 2, name: '10%' },
  { id: 3, name: '15%' },
  { id: 4, name: '20%' },
];

const SET_UP_MONTH = [
  { id: 1, name: '3M' },
  { id: 2, name: '6M' },
  { id: 3, name: 'IY' },
];

const Investment: React.FC = () => {
  const route = useRoute<RouteType>();
  const inputRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();
  const [investMoreType, setInvestMoreType] = useState<any>(route.params?.invest_more_flow);
  const [withdrawAmount, setWithdrawAmount] = useState<string>(
    route.params?.invest_more_flow == 'sip' ? '500' : '5000',
  );
  const [receivedString, setReceivedString] = useState<string | null>(null);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [editSipDate, setEditSipDate] = useState<string>('9');
  const [suffixes, setSuffixes] = useState<string>('');
  const [stepUpMonth, setStepUpMonth] = useState<number>(null);
  const [stepUpPercent, setStepUpPercent] = useState<number>(null);
  const [sipStepUpModalStatus, setSipStepUpModalStatus] = useState<boolean>(false);
  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);

  // listen for data from Screen2
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (route.params && (route.params as any).returnedString) {
        setReceivedString((route.params as any).returnedString);
        // setSipAmount((route.params as any).investmentAmount);
        // setLumpsumAmount((route.params as any).investmentAmount);
        console.log('setInvestMoreType:', setInvestMoreType);
      }
    });
    return unsubscribe;
  }, [navigation, route.params]);

  useEffect(() => {
    _setSuffixesDate(editSipDate);
  }, [editSipDate]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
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

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    // if (investMoreType == 1) {
    //   setSuccessModalStatus(true);
    // } else {
    setOtpInputTextStatus(true);
    // }
  };

  //Function to handle the success otp modal
  const _handleSuccessOtpModal = () => {
    setOtpInputTextStatus(false);
    setSuccessModalStatus(true);
  };

  //Function to handle the success modal
  const _handleSuccessModal = () => {
    setSuccessModalStatus(false);
    navigation.popToTop(1);
    navigation.navigate('order-detail', {
      sub_order_list: false,
    });
  };

  //Inline component
  const InvestMoreItems = (props: InvestMoreProps) => {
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
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Invest
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.padding16,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.marginTop16,
                  Styles.backgroundColorGreyOpacity10,
                ]}
              >
                <View style={[Styles.rowCenter]}>
                  <Image
                    source={Images.house}
                    style={[Styles.height24, Styles.width24, Styles.marginRight8]}
                  />
                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Dream House
                    </Text>
                    {(investMoreType == 'lumpsum' || investMoreType == 'sip') && (
                      <View>
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.colorIronSideGrey,
                            Styles.rubikRegular,
                          ]}
                        >
                          Min {investMoreType == 'lumpsum' ? 'Lumpsum' : 'SIP'} ₹
                          {investMoreType == 'lumpsum'
                            ? _formatToRupees(5000)
                            : _formatToRupees(500)}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop40]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                    Styles.textAlignCenter,
                  ]}
                >
                  Enter amount*
                </Text>

                <View style={[Styles.alignItemsCenter]}>
                  <View style={[Styles.rowCenter, Styles.alignItemsCenter]}>
                    <Text
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                      ]}
                    >
                      ₹
                    </Text>
                    <TextInput
                      value={withdrawAmount.length == 0 ? '' : _formatToRupees(withdrawAmount)}
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                        Styles.marginTop4,
                      ]}
                      onBlur={() => setWithdrawAmount(_formatToRupees(withdrawAmount))}
                      ref={inputRef}
                      keyboardType={'number-pad'}
                      returnKeyType={'done'}
                      maxLength={9}
                      onChangeText={(val) => setWithdrawAmount(val)}
                    />
                  </View>

                  <View
                    style={[Styles.height1, Styles.backgroundColorLightishSilver, Styles.width236]}
                  />
                </View>
              </View>
              <View style={[Styles.paddingTop8, Styles.alignSelfCenter, Styles.rowCenter]}>
                {(investMoreType == 'sip' ? SIP_AMOUNT_VALUE : AMOUNT_VALUE).map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        Styles.backgroundColorGreyOpacity10,
                        Styles.borderWidth1,
                        Styles.borderColorLightishSilver,
                        Styles.borderRadius16,
                        Styles.paddingHorizontal12,
                        Styles.paddingVertical2,
                        Styles.marginRight8,
                      ]}
                      onPress={() => {
                        const current = parseInt(withdrawAmount.replace(/,/g, ''), 10) || 0;
                        const add = parseInt(item.name.replace(/,/g, ''), 10) || 0;
                        const total = current + add;

                        setWithdrawAmount(total.toString());
                      }}
                    >
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight20,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        {_formatToRupees(item.name)}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {investMoreType == 'sip' && (
                <View style={[Styles.marginTop32]}>
                  <InvestMoreItems title={'First instalment'} value={'Today'} />
                  <View
                    style={[
                      Styles.alignSelfCenter,
                      Styles.height1,
                      Styles.backgroundGreyGoose,
                      Styles.width328,
                      Styles.marginVertical8,
                    ]}
                  />
                  <InvestMoreItems
                    title={'SIP Date'}
                    value={`${
                      receivedString != null ? receivedString : editSipDate
                    }${suffixes} of every month`}
                    icon={true}
                  />

                  <View
                    style={[
                      Styles.rowCenter,
                      Styles.marginTop24,
                      Styles.backgroundColorGreyOpacity10,
                      Styles.padding16,
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.borderRadius20,
                      Styles.spaceBetween,
                    ]}
                  >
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
                          Styles.lineHeight12,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                          Styles.paddingTop8,
                        ]}
                      >
                        {stepUpMonth == null
                          ? 'Auto-increase SIP to boost returns'
                          : `Increase ${stepUpPercent} after every ${stepUpMonth}`}
                      </Text>
                    </View>

                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.borderWidth1,
                        Styles.paddingVertical9,
                        Styles.paddingHorizontal16,
                        Styles.borderColorDarkPrimary,
                        Styles.borderRadius32,
                      ]}
                      onPress={() => setSipStepUpModalStatus(true)}
                    >
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.rubikMedium,
                          Styles.colorDarkPrimary,
                        ]}
                      >
                        {(stepUpMonth || stepUpPercent) == null ? 'Add Step-up' : 'Edit'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>

      {successModalStatus && (
        <OrderSuccessModal
          show={successModalStatus}
          btnType={1}
          image_type={2}
          content={'Order Placed Successfully'}
          message={
            'Your order has been confirmed. You will receive a confirmation email shortly with tracking details.'
          }
          label="View order details"
          onClose={() => setSuccessModalStatus(false)}
          onPress={() => _handleSuccessModal()}
        />
      )}

      {sipStepUpModalStatus && (
        <SipStepUp
          show={sipStepUpModalStatus}
          onClose={_handleModalClose}
          onPress={(month, percent) => _handleAddStepUp(month, percent)}
          step_up_percent={SET_UP_PERCENT}
          step_up_month={SET_UP_MONTH}
        />
      )}

      {OtpInputTextStatus && (
        <OtpInputTextModal
          button_label={'Proceed'}
          show={OtpInputTextStatus}
          onClose={() => setOtpInputTextStatus(false)}
          onSubmit={() => _handleSuccessOtpModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default Investment;
