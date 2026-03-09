/* File : swp-detail.tsx
 * Description : swp details funds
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
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { OrderSuccessModal, OtpInputTextModal, WhyBasket } from '../../Components/Modals';
import { SliderComponent } from '../../Components/Other';
import { PrimaryButton } from '../../Components/Buttons';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

const SwpDetail: React.FC = () => {
  const route = useRoute<Screen0NavProp>();

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [howSwpWorksStatus, setHowSwpWorksStatus] = useState<boolean>(false);
  const [swpDate, setSwpDate] = useState<string>('9');
  const [receivedString, setReceivedString] = useState<string | null>(null);
  const [sliderValue, setSliderValue] = useState<number>(1000);
  const [installment, setInstallment] = useState<number>(6);
  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);
  const [swpSuccessModal, setSwpSuccessModal] = useState<boolean>(false);

  // listen for data from Screen2
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (route.params && (route.params as any).returnedString) {
        setReceivedString((route.params as any).returnedString);
      }
    });
    return unsubscribe;
  }, [navigation, route.params]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the switch fund
  const _handleSwpDate = () => {
    console.log('receivedString::', receivedString);

    setSwpDate(swpDate);
    navigation.navigate('sip-date', {
      initialString: receivedString != null ? receivedString : swpDate,
      onGoBack: (swpDate: string) => {
        setReceivedString(swpDate);
      },
    });
  };

  //Function to handle the change in slider
  const _handleSlider = (value: number, type: number) => {
    if (type == 1) {
      setSliderValue(value);
    } else {
      setInstallment(value);
    }
  };

  function _handleChangeValue(value: number, type: number) {
    if (type == 1) {
      setSliderValue(value);
    } else {
      setInstallment(value);
    }
  }

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    setOtpInputTextStatus(true);
  };

  //Function to handle the success otp modal
  const _handleSuccessOtpModal = () => {
    setOtpInputTextStatus(false);
    setSwpSuccessModal(true);
  };

  //Function to handle the success modal
  const _handleSuccessSwitchModal = () => {
    setSwpSuccessModal(false);
    navigation.popToTop();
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
                  SWP
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorLightPeriwingle,
                  Styles.borderRadius20,
                ]}
              >
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.marginTop16,
                    Styles.spaceBetween,
                  ]}
                >
                  <View style={[Styles.rowCenter]}>
                    <Image
                      source={Images.icici}
                      style={[Styles.height32, Styles.width32, Styles.marginRight6]}
                    />
                    <Text
                      style={[
                        Styles.width234,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      ICICI Prudential Large cap fund direct growth
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    Styles.marginTop12,
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.spaceBetween,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight23,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Available to withdraw
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹600.90
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.paddingTop16,
                    Styles.paddingVertical2,
                    Styles.backgroundColorLightPeriwingle,
                    Styles.borderBottomLeftRadius20,
                    Styles.borderBottomRightRadius20,
                  ]}
                  onPress={() => setHowSwpWorksStatus(true)}
                >
                  <View style={[Styles.rowCenter, Styles.alignSelfCenter, Styles.paddingBottom4]}>
                    <Text
                      style={[
                        Styles.textAlignCenter,
                        Styles.fontSize10,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.dottedUnderlineBlack,
                      ]}
                    >
                      How SWP works?
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={[Styles.marginTop16]}>
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    SWP Date{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight14,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      (Monthly)
                    </Text>
                  </Text>

                  <View
                    style={[
                      Styles.borderRadius4,
                      Styles.backgroundColorLavendarLight,
                      Styles.Width95,
                      Styles.rowCenter,
                      Styles.paddingVertical6,
                      Styles.paddingHorizontal4,
                      Styles.spaceBetween,
                    ]}
                  >
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => _handleSwpDate()}
                    >
                      <Icon name={'calendar'} size={CONSTANTS.Width20} color={COLORS.BLACK} />
                    </TouchableOpacity>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      {receivedString != null ? receivedString : swpDate}
                    </Text>
                  </View>
                </View>

                <View style={[Styles.paddingTop16, Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Withdrawal per month
                  </Text>

                  <View
                    style={[
                      Styles.borderRadius4,
                      Styles.backgroundColorLavendarLight,
                      Styles.Width95,
                      Styles.rowCenter,
                      Styles.paddingVertical6,
                      Styles.paddingHorizontal4,
                      Styles.spaceBetween,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      ₹
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      {_formatToRupees(sliderValue)}
                    </Text>
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={sliderValue}
                  onValueChange={(val) => _handleSlider(val, 1)}
                  onValueVaries={(val) => _handleChangeValue(val, 1)}
                  slider_height={8}
                  step={100}
                  slider_width={320}
                  min={100}
                  max={20000}
                />

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    No. Of instalments
                  </Text>

                  <View
                    style={[
                      Styles.borderRadius4,
                      Styles.backgroundColorLavendarLight,
                      Styles.Width95,
                      Styles.paddingVertical6,
                      Styles.paddingHorizontal4,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.alignSelfFlexEnd,
                      ]}
                    >
                      {installment}
                    </Text>
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={installment}
                  onValueChange={(val) => _handleSlider(val, 2)}
                  onValueVaries={(val) => _handleChangeValue(val, 2)}
                  slider_height={8}
                  slider_width={320}
                  step={1}
                  min={1}
                  max={20}
                />
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Start SWP'}
            />
          </View>
        </ImageBackground>
      </View>

      {howSwpWorksStatus && (
        <WhyBasket
          show={howSwpWorksStatus}
          title={'How SWP Works?'}
          content={
            'A Systematic Withdrawal Plan (SWP) lets you withdraw a fixed amount from your mutual fund at regular intervals. It offers consistent cash flow while the rest of your investment stays invested.'
          }
          label={'Understood'}
          onClose={() => setHowSwpWorksStatus(false)}
          onSubmit={() => setHowSwpWorksStatus(false)}
        />
      )}

      {OtpInputTextStatus && (
        <OtpInputTextModal
          button_label={'Verify'}
          show={OtpInputTextStatus}
          onClose={() => setOtpInputTextStatus(false)}
          onSubmit={() => _handleSuccessOtpModal()}
        />
      )}

      {swpSuccessModal && (
        <OrderSuccessModal
          show={swpSuccessModal}
          btnType={1}
          image_type={1}
          content={'SWP Request successfully placed'}
          message={'We have received your request and its being processed.'}
          label="View order details"
          onClose={() => setSwitchSuccessModal(false)}
          onPress={() => _handleSuccessSwitchModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default SwpDetail;
