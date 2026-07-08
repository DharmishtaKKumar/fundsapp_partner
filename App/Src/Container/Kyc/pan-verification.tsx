/* File :pan-verification.tsx
 * Description : pan verification step
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { CustomDatePicker, CustomTextInput } from '../../Components/TextInputs';
import { _formatDate } from '../../../Helper/converter';
import { KycOtpModal } from '../../Components/Modals';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  list: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function PanVerification(): React.JSX.Element {
  const panNumberRef = useRef<TextInput>(null);
  const dateOfBirthRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKycVerified, setIsKycVerified] = useState<boolean>(true);
  const [panNumber, setPanNumber] = useState<string>('');
  const [panNumberError, setPanNumberError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [dob, setDob] = useState<string>('');
  const [dobError, setDobError] = useState<string>('');
  const [maxDate, setMaxDate] = useState<Date>();
  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);

  console.log('setIsKycVerified', setIsKycVerified);

  useEffect(() => {
    setPanNumberError('');
  }, [panNumber]);

  useEffect(() => {
    setDobError('');
  }, [dob]);

  useEffect(() => {
    _maxDate(18);
  }, []);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // get 18 year ago date
  function _maxDate(years: number) {
    const today_date = new Date();
    const d = (today_date.getUTCDate() < 10 ? '0' : '') + today_date.getUTCDate();
    const y = today_date.getUTCFullYear() - years;
    const m = (today_date.getUTCMonth() < 10 ? '0' : '') + (today_date.getUTCMonth() + 1);
    let js_date = [d, m, y].join('-');
    js_date = _formatDate(js_date);
    const date = new Date(js_date + 'T00:00:00.000Z');
    setMaxDate(date);
  }

  //Function to handle the success otp modal
  const _handleOtpModal = (otp: string) => {
    _panVerifyOtp(otp);
    // setOtpInputTextStatus(false);
    // navigation.navigate('confirm-pan', { is_kyc: isKycVerified });
  };

  const _validation = () => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    if (panNumber.length == 0) {
      setPanNumberError('Please enter the pan number');
      return false;
    } else if (!panRegex.test(panNumber)) {
      setPanNumberError('Pan number is not valid');
      return false;
    } else if (dob.length == 0) {
      setDobError('Please enter the date of birth');
      return false;
    }
    return true;
  };

  // configure-pin API
  async function _handlePrimaryButton() {
    const is_valid = _validation();
    console.log('is_valid', is_valid);
    if (!_validation()) {
      return;
    }
    _panGetOtp();
  }

  async function _panGetOtp() {
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    setApiLoading(true);
    const get = false;
    const api = 'kyc/pan/get-otp';
    const token = accessToken; // no token required for this request
    const params = {
      pan: panNumber.trim().toUpperCase(),
      dob: dob.toString(),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params, token);
      if (response.status_code == 200) {
        setOtpInputTextStatus(true); // open the OTP modal once the OTP is sent
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  async function _panVerifyOtp(otp: string) {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'kyc/pan/verify-otp';
    const token = accessToken;
    const params = {
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params, token);
      if (response.status_code == 200) {
        setOtpInputTextStatus(false);
        navigation.navigate('confirm-pan', { is_kyc: isKycVerified });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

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
            <View style={[Styles.paddingHorizontal16]}>
              <View
                style={[
                  Styles.rowCenter,
                  Styles.spaceBetween,
                  Styles.marginTop16,
                  Styles.marginBottom16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorAmericanSilver,
                    Styles.padding6,
                    Styles.borderRadius40,
                  ]}
                >
                  <Icon
                    name={'question-info'}
                    size={CONSTANTS.Width19}
                    color={COLORS.BLACK}
                    style={[Styles.alignItemsCenter]}
                  />
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Enter your PAN number
              </Text>

              <View style={[Styles.paddingTop4, Styles.paddingBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorGraniteGray,
                  ]}
                >
                  This helps verify your identity for KYC compliance.
                </Text>
              </View>

              <CustomTextInput
                id="pan_number"
                prefix={null}
                suffix={null}
                label="Enter your PAN number"
                value={panNumber}
                inputRef={panNumberRef}
                error={panNumberError}
                placeHolder="Enter PAN number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                maxLength={10}
                keyboardType="none"
                autoCapitalize="characters"
                autoFocus={false}
                onChangeText={(val) => setPanNumber(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('panNumber')}
                autoCompleteType="none"
                onSubmitEditing={() => dateOfBirthRef.current?.focus()}
              />

              <View style={[Styles.paddingTop16]}>
                <CustomDatePicker
                  label="Add your date of birth"
                  isMandatory={true}
                  error={dobError}
                  value={dob}
                  maxDate={maxDate}
                  onConfirm={(val) => setDob(val)}
                />
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={apiLoading || !panNumber || !dob}
              onPress={() => _handlePrimaryButton()}
              is_regular={true}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>

      {OtpInputTextStatus && (
        <KycOtpModal
          show={OtpInputTextStatus}
          email={'+91 9999999999'}
          onClose={() => setOtpInputTextStatus(false)}
          onSubmit={(otp) => _handleOtpModal(otp)}
        />
      )}
    </SafeAreaView>
  );
}
