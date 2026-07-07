/* File : signup.tsx
 * Description : signup screen for app
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, ImageBackground, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { useNavigation } from '@react-navigation/native';
import { PhoneTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { Service } from '../../../Service';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';

const ForgotPin: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // reference declarations
  const phoneRef = useRef<TextInput | null>(null);

  // useStates declarations
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');

  useEffect(() => {
    setPhoneError('');
  }, [phone]);

  //handling phone number
  const _handlePhone = (value: string) => {
    if (countryCode === '+91' && value.length === 10) {
      phoneRef.current?.blur();
    }
    setPhone(value);
  };

  const _handlePrimaryButton = () => {
    // setApiLoading(true);
    const is_valid = _validatePhone();
    console.log('is_valid:', is_valid);

    if (is_valid == true) {
      // _getOtp();
      navigation.navigate('verify-otp', {
        phone: phone,
        data: 'RESET_PIN',
        countryCode: countryCode ?? '',
      });
    } else {
      setApiLoading(false);
    }
  };

  // phone number validation (same as signup - +91 requires 10 digits)
  const _validatePhone = () => {
    const phone_regex = /^[6-9]\d{9}$/gi;
    if (phone.length == 0) {
      setPhoneError('Mobile number is required');
      phoneRef.current?.focus();
      return false;
    } else if (phone.length != 10 && countryCode === '+91') {
      setPhoneError('Enter a valid mobile number');
      phoneRef.current?.focus();
      return false;
    } else if (phone_regex.test(phone) == false && countryCode === '+91') {
      setPhoneError('Enter a valid mobile number');
      phoneRef.current?.focus();
      return false;
    }
    return true;
  };

  async function _getOtp() {
    console.log(' --- ', Config.API_URL);
    const get = false;
    // ===== NEW: v1.0 spec — POST /partner/auth/forgot-mpin/get-otp =====
    const api = 'auth/forgot-mpin/get-otp';
    // const api = 'auth/send-otp';
    const token = null;
    // ===== NEW: v1.0 spec body — { country_code, mobile } =====
    const params = {
      country_code: countryCode,
      mobile: phone,
    };
    // ===== ORIGINAL CODE (commented out) =====
    // const params = {
    //   country_code: countryCode,
    //   phone_number: phone,
    //   otp_type: 'RESET_PIN',
    // };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.navigate('verify-otp', {
          phone: phone,
          data: response?.data?.flow ?? '',
          countryCode: countryCode ?? '',
        });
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
    <SafeAreaView style={[Styles.flexGrowOne]} edges={myEdges}>
      {/* status bar */}
      <Statusbar type={1} />

      <View style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.background_gradient}
          style={[Styles.fullWidth, Styles.fullHeight]}
        >
          <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <HeaderTab navigationEnabled={true} type={1} icon={true} />
            <ScrollView
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.flexGrowOne]}
              overScrollMode={'never'}
            >
              <View style={[Styles.paddingTop25]}>
                <Text
                  style={[
                    Styles.fontSize28,
                    Styles.lineHeight36,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Verify your Mobile Number to reset PIN
                </Text>
              </View>

              <View style={[Styles.paddingTop25]}>
                <PhoneTextInput
                  label={'Your Mobile number'}
                  isMandatory={true}
                  value={phone}
                  inputRef={phoneRef}
                  placeholder={'Phone number'}
                  error={phoneError}
                  editable={true}
                  countryCode={countryCode}
                  onChangeCountryCode={setCountryCode}
                  onChangeValue={_handlePhone}
                />
              </View>
            </ScrollView>

            <View style={[Styles.marginBottom24]}>
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                  Styles.marginRight4,
                ]}
              >
                Join with confidence! We value transparency. By continuing, you agree to our{' '}
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.rubikMedium,
                    Styles.colorDarkPrimary,
                  ]}
                >
                  Terms of services{' '}
                </Text>
                and{' '}
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.rubikMedium,
                    Styles.colorDarkPrimary,
                  ]}
                >
                  Privacy Policy
                </Text>
                .
              </Text>

              <View style={[Styles.marginTop16, Styles.paddingBottom16]}>
                <PrimaryButton
                  loading={apiLoading}
                  type={2}
                  disabled={countryCode === '+91' && phone.length != 10}
                  onPress={() => _handlePrimaryButton()}
                  label={'Continue'}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default ForgotPin;
