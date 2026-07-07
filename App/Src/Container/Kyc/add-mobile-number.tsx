/* File :add-mobile-number.tsx
 * Description : add mobile number step
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { KycOtpModal } from '../../Components/Modals';
import { CustomTextInput } from '../../Components/TextInputs';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, object | undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const AddMobileNumber: React.FC = () => {
  const mobileNumberRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);

  useEffect(() => {
    setMobileNumberError('');
  }, [mobileNumber]);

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

  // Open OTP modal after validation
  const _handleOtpModal = () => {
    Keyboard.dismiss();
    if (!_validation()) {
      return;
    }
    _getVerificationOtp();
    // ===== ORIGINAL CODE (commented out) =====
    // setOtpInputTextStatus(true);
  };

  // ===== NEW: backend call — POST kyc/get-verification-otp (no token required) =====
  async function _getVerificationOtp() {
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    setApiLoading(true);
    const get = false;
    const api = 'kyc/get-verification-otp';
    const token = accessToken; // no token required for this request
    const params = {
      type: 'mobile', // "mobile" or "email"
      country_code: '+91',
      phone_number: mobileNumber,
      email: null,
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

  // Auto-dismiss keyboard once 10 digits are entered
  const _onChangeMobile = (val: string | number) => {
    const str = typeof val === 'number' ? val.toString() : val;
    setMobileNumber(str);
    if (str.length === 10) {
      Keyboard.dismiss();
    }
  };

  // Close OTP modal
  const _closeOtpModal = () => {
    setOtpInputTextStatus(false);
  };

  // Handle OTP submit
  const _onOtpSubmit = (otp: string) => {
    _verifyVerificationOtp(otp);
    // ===== ORIGINAL CODE (commented out) =====
    // setOtpInputTextStatus(false);
    // setApiLoading(true);
    // setTimeout(() => {
    //   setApiLoading(false);
    //   navigation.navigate('kyc-steps', { current_step: 2 });
    // }, 300);
  };

  // ===== NEW: backend call — POST kyc/verify-verification-otp =====
  async function _verifyVerificationOtp(otp: string) {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'kyc/verify-verification-otp';
    const token = accessToken;
    const params = {
      type: 'mobile', // "mobile" or "email"
      phone_number: mobileNumber,
      email: null,
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params, token);
      if (response.status_code == 200) {
        setOtpInputTextStatus(false); // close OTP modal
        navigation.navigate('kyc-steps', { current_step: 2 });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  const _validation = () => {
    const mobileRegex = /^[6-9]\d{9}$/;
    if (mobileNumber.length == 0) {
      setMobileNumberError('Please enter the mobile number');
      return false;
    } else if (!mobileRegex.test(mobileNumber)) {
      setMobileNumberError('Mobile number is not valid');
      return false;
    }
    return true;
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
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
                Mobile Number Verification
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
                  This helps verify your mobile number.
                </Text>
              </View>

              <CustomTextInput
                id="mobile_number"
                prefix={null}
                suffix={null}
                label="Enter your mobile number"
                value={mobileNumber}
                inputRef={mobileNumberRef}
                error={mobileNumberError}
                placeHolder="Enter mobile number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                maxLength={10}
                keyboardType="number-pad"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => _onChangeMobile(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('mobileNumber')}
                autoCompleteType="none"
              />
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              is_regular={true}
              onPress={_handleOtpModal}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>

      {OtpInputTextStatus && (
        <KycOtpModal
          show={OtpInputTextStatus}
          mobileNumber={mobileNumber}
          onClose={_closeOtpModal}
          onSubmit={_onOtpSubmit}
        />
      )}
    </SafeAreaView>
  );
};
export default AddMobileNumber;
