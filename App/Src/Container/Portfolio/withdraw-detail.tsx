/* File : withdraw-detail.tsx
 * Description : withdraw-detail funds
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
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../../Components/Buttons';
import { OrderSuccessModal, OtpModal } from '../../Components/Modals';
import { SliderComponent } from '../../Components/Other';
import { CustomTextInput } from '../../Components/TextInputs';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

const WithdrawDetail: React.FC = () => {
  const withdrawalAmountRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [sliderValue, setSliderValue] = useState<number>(8900);
  const [focusId, setFocusId] = useState<string>('');
  const [withdrawalAmount, setWithdrawAmount] = useState<string>('');
  const [withdrawalAmountError, setWithdrawalAmountError] = useState<string>('');
  const [isWithdrawAll, setIsWithdrawAll] = useState<boolean>(false);
  const [otpModalStatus, setOtpModalStatus] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setWithdrawalAmountError('');
  }, [withdrawalAmount]);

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

  //Function to validate
  const _validatation = () => {
    if (!isWithdrawAll) {
      if (withdrawalAmount == 0) {
        setWithdrawalAmountError('Please enter the amount');
        return false;
      }
    }
    return true;
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    const is_valid = _validatation();
    if (is_valid == true) {
      setOtpModalStatus(true);
    }
  };

  //Function to handle the otp modal
  const _handleOtpModal = () => {
    setOtpModalStatus(false);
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

  //INLINE COMPONENT
  const WithdrawInfo = (data) => {
    return (
      <View>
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
          style={[Styles.fontSize14, Styles.lineHeight20, Styles.rubikRegular, Styles.colorCynder]}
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
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Withdraw
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.backgroundColorGreyOpacity10,
                ]}
              >
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.margin8,
                    Styles.paddingHorizontal12,
                    Styles.paddingTop12,
                    Styles.borderColorWhite,
                    Styles.borderRadius16,
                    Styles.backgroundColorGreyOpacity50,
                  ]}
                >
                  <View
                    style={[
                      Styles.spaceBetween,
                      Styles.paddingTop12,
                      Styles.rowCenter,
                      Styles.paddingBottom8,
                    ]}
                  >
                    <View style={[Styles.rowCenter]}>
                      <Image
                        source={Images.icici}
                        style={[Styles.height24, Styles.width24, Styles.marginRight8]}
                      />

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
                    </View>
                    <View style={[Styles.rowCenter]}>
                      <View
                        style={[
                          Styles.paddingVertical4,
                          Styles.paddingHorizontal8,
                          Styles.marginRight4,
                          Styles.backgroundColorPrimaryOpacity30,
                          Styles.borderRadius16,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.rubikRegular,
                            Styles.colorPrimary,
                          ]}
                        >
                          Sip
                        </Text>
                      </View>
                      <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}>
                        <Icon
                          name={'arrow-left'}
                          size={CONSTANTS.Width16}
                          color={COLORS.PRIMARY_COLOR}
                          style={[Styles.transForm180]}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    You are{' '}
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      62%{' '}
                    </Text>
                    closer to your goal keep investing to reach your goal of{' '}
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      {' '}
                      ₹5,00,000
                    </Text>
                  </Text>

                  <SliderComponent
                    type={3}
                    value={sliderValue}
                    onValueChange={(val) => _handleSlider(val)}
                    onValueVaries={(val) => _handleChangeValue(val)}
                    slider_height={8}
                    step={100}
                    slider_width={289}
                    min={100}
                    max={20000}
                  />
                </View>
                <View style={[Styles.paddingHorizontal16, Styles.paddingVertical12]}>
                  <View style={[Styles.row, Styles.spaceBetween]}>
                    <WithdrawInfo title={'Current Units'} value={'18.16 units'} />

                    <WithdrawInfo title={'Current Value'} value={'₹2,78,999'} />
                  </View>

                  <View style={[Styles.paddingTop12]}>
                    <WithdrawInfo title={'Transfer to bank'} value={'10 Jul, by 2:00 PM'} />
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="withdrawal_amount"
                  prefix={'₹'}
                  suffix={null}
                  label="Amount to Withdraw"
                  value={
                    isWithdrawAll
                      ? _formatToRupees(278999)
                      : withdrawalAmount
                      ? _formatToRupees(withdrawalAmount)
                      : ''
                  }
                  inputRef={withdrawalAmountRef}
                  error={withdrawalAmountError}
                  placeHolder="0"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={7}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  info={'Approx units 0.00'}
                  onChangeText={(val) => setWithdrawAmount(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('withdrawalAmount')}
                  autoCompleteType="none"
                  onSubmitEditing={() => withdrawalAmountRef.current?.focus()}
                />
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.paddingTop10, Styles.rowCenter]}
                onPress={() => setIsWithdrawAll(!isWithdrawAll)}
              >
                <Icon
                  name={isWithdrawAll ? 'selected-square-2' : 'unselect-square'}
                  size={CONSTANTS.Width16}
                  color={isWithdrawAll ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                  style={[Styles.marginRight4]}
                />

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Withdraw all
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Withdraw'}
            />
          </View>
        </ImageBackground>
      </View>

      {otpModalStatus && (
        <OtpModal
          show={otpModalStatus}
          onClose={() => setOtpModalStatus(false)}
          onSubmit={() => _handleOtpModal()}
        />
      )}

      {successModalStatus && (
        <OrderSuccessModal
          show={successModalStatus}
          btnType={1}
          image_type={2}
          content={'Withdrawal Successful'}
          message={
            'Your order has been confirmed. You will receive a confirmation email shortly with tracking details.'
          }
          label="View order details"
          onClose={() => setSuccessModalStatus(false)}
          onPress={() => _handleSuccessModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default WithdrawDetail;
