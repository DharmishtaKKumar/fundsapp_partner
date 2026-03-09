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
import { CustomTextInput, PhoneTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { Service } from '../../../Service';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';

const ConfirmEmailPhone: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // reference declarations
  const phoneRef = useRef<TextInput | null>(null);

  // useStates declarations
  const [isPhone] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');

  useEffect(() => {
    setPhoneError('');
  }, [phone]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  //handling phone number
  const _handlePhone = (value: string) => {
    if (value.length == 10) {
      phoneRef.current?.blur();
    }
    setPhone(value);
  };

  const _handlePrimaryButton = () => {
    setApiLoading(true);
    const is_valid = _validate();
    console.log('is_valid:', is_valid);

    // if (is_valid == true) {
    //   _getOtp();
    // } else {
    //   setApiLoading(false);
    // }
  };

  // phone number validation
  const _validate = () => {
    if (isPhone) {
      const phone_regex = /^[6-9]\d{9}$/gi;
      if (phone.length == 0) {
        setPhoneError('Mobile number is required');
        phoneRef.current?.focus();
        return false;
      } else if (phone.length != 10) {
        setPhoneError('Enter a valid mobile number');
        phoneRef.current?.focus();
        return false;
      } else if (phone_regex.test(phone) == false) {
        setPhoneError('Enter a valid mobile number');
        phoneRef.current?.focus();
        return false;
      }
      return true;
    } else {
      const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.length == 0) {
        setEmailError('Email address is required');
        return false;
      } else if (email_regex.test(email) == false) {
        setEmailError('Enter a valid email address');
        return false;
      }
      return true;
    }
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  async function _getOtp() {
    console.log(' --- ', Config.API_URL);
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: '+91',
      phone_number: phone,
      otp_type: 'RESET_PIN',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.navigate('verify-otp', { phone: phone, data: response?.data?.flow ?? '' });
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
                  {isPhone ? 'Confirm your Phone Number' : 'Confirm your Email Address'}
                </Text>
              </View>

              <View style={[Styles.paddingTop25]}>
                {isPhone ? (
                  <PhoneTextInput
                    label={'Your Mobile number'}
                    isMandatory={true}
                    value={phone}
                    inputRef={phoneRef}
                    placeholder={'Phone number'}
                    error={phoneError}
                    editable={false}
                    // onPressIcon={_handleIcon}
                    onChangeValue={_handlePhone}
                  />
                ) : (
                  <CustomTextInput
                    id="email"
                    label="Your Email*"
                    value={email ?? ''}
                    error={emailError}
                    placeHolder="Email"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    maxLength={12}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setEmail(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('email')}
                    autoCompleteType="none"
                  />
                )}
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
                  disabled={isPhone ? phone.length != 10 : email.length == 0}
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

export default ConfirmEmailPhone;
