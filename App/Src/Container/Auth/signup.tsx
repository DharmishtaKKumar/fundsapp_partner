/* File : signup.tsx
 * Description : signup screen for app
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, ImageBackground, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { useNavigation } from '@react-navigation/native';
import { CustomTextInput, PhoneTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

const Signup: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // reference declarations
  const phoneRef = useRef<TextInput | null>(null);

  // useStates declarations
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [flow, setFlow] = useState('');
  const [loginType, setLoginType] = useState<'mobile' | 'pan'>('mobile');
  const [pan, setPan] = useState<string>('');
  const [panError, setPanError] = useState<string>('');

  useEffect(() => {
    setPhoneError('');
  }, [phone]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  useEffect(() => {
    setPanError('');
  }, [pan]);

  //handling phone number
  const _handlePhone = (value: string) => {
    if (countryCode === '+91' && value.length === 10) {
      phoneRef.current?.blur();
    }
    setPhone(value);
  };

  const _handlePrimaryButton = () => {
    const is_valid = loginType === 'mobile' ? _validatePhone() : _validatePan();

    if (is_valid === true) {
      _getOtp();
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

  // phone number validation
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
    if (countryCode !== '+91' && flow === 'SIGNUP') {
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
    return true;
  };

  // PAN format: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F)
  const _validatePan = () => {
    const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const panUpper = pan.trim().toUpperCase();
    if (panUpper.length === 0) {
      setPanError('PAN is required');
      return false;
    }
    if (panUpper.length !== 10) {
      setPanError('PAN must be 10 characters');
      return false;
    }
    if (!pan_regex.test(panUpper)) {
      setPanError('Enter a valid PAN');
      return false;
    }
    return true;
  };

  const _handleGooglebutton = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('User Info:--->', userInfo);
      navigation.navigate('verify-otp', { phone: '9898989898' });
    } catch (error) {
      console.log('Google Sign-In Error:', error);
    }
  };

  async function _getOtp() {
    setApiLoading(true);
    const get = false;
    const api = 'auth/get-otp';
    // const api = 'auth/send-otp';
    const token = null;
    // ===== NEW: backend body for auth/get-otp =====
    // { country_code, phone_number, pan_number, auth_type }  (auth_type: "mobile" | "pan")
    const params = {
      country_code: countryCode,
      phone_number: loginType === 'mobile' ? phone : null,
      pan_number: loginType === 'pan' ? pan.trim().toUpperCase() : null,
      auth_type: loginType, // "mobile" or "pan"
    };
    // ===== ORIGINAL CODE (commented out) =====
    // const params =
    //   loginType === 'mobile'
    //     ? { "mobile": phone, "auth_type": "mobile" }
    //     : { pan: pan.trim().toUpperCase(), "auth_type": "pan" };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setFlow(response?.data?.flow ?? '');
        if (response?.data?.flow === 'SIGNUP' && countryCode !== '+91' && email?.length === 0) {
          setApiLoading(false);
          return;
        } else {
          navigation.navigate('verify-otp', {
            phone: phone,
            pan: pan,
            data: response?.data?.flow ?? '',
            email: email,
            countryCode: countryCode ?? '',
            loginType: loginType,
          });
        }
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
            <View style={[Styles.row, Styles.center]}>
              <HeaderTab navigationEnabled={false} type={1} icon={true} />
            </View>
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
                  Welcome to FundsApp Partner Portal
                </Text>
              </View>

              <View style={[Styles.paddingTop12]}>
                <Text style={[Styles.fontSize12, Styles.rubikRegular, Styles.colorIronSideGrey]}>
                  {'Login to continue with your \nonboarding process.'}
                </Text>
              </View>

              <View style={[Styles.paddingTop20, Styles.row]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setLoginType('mobile')}
                  style={[
                    Styles.flexOne,
                    Styles.paddingVertical10,
                    Styles.center,
                    Styles.borderRadius24,
                    Styles.marginRight8,
                    loginType === 'mobile'
                      ? Styles.backgroundColorsDarkPrimary
                      : [
                          Styles.backgroundColorTransparent,
                          Styles.borderWidth3,
                          Styles.borderColorDarkPrimary,
                        ],
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.rubikMedium,
                      loginType === 'mobile' ? Styles.colorPureWhite : Styles.colorCynder,
                    ]}
                  >
                    Mobile number
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setLoginType('pan')}
                  style={[
                    Styles.flexOne,
                    Styles.paddingVertical10,
                    Styles.center,
                    Styles.borderRadius24,
                    loginType === 'pan'
                      ? Styles.backgroundColorsDarkPrimary
                      : [
                          Styles.backgroundColorTransparent,
                          Styles.borderWidth3,
                          Styles.borderColorDarkPrimary,
                        ],
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.rubikMedium,
                      loginType === 'pan' ? Styles.colorPureWhite : Styles.colorCynder,
                    ]}
                  >
                    PAN
                  </Text>
                </TouchableOpacity>
              </View>

              {loginType === 'mobile' ? (
                <View style={[Styles.paddingTop25]}>
                  <PhoneTextInput
                    label={'Your Mobile number'}
                    isMandatory={true}
                    value={phone}
                    inputRef={phoneRef}
                    placeholder={'98765 43210'}
                    error={phoneError}
                    editable={true}
                    countryCode={countryCode}
                    onChangeCountryCode={setCountryCode}
                    onChangeValue={_handlePhone}
                  />
                </View>
              ) : (
                <View style={[Styles.paddingTop25]}>
                  <CustomTextInput
                    id="pan"
                    type={0}
                    label="PAN"
                    isMandatory={true}
                    prefix={null}
                    suffix={null}
                    value={pan}
                    error={panError}
                    placeHolder="PAN"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    maxLength={10}
                    keyboardType="default"
                    autoCapitalize="characters"
                    autoFocus={false}
                    onChangeText={(val) =>
                      setPan(
                        val
                          .replace(/[^A-Za-z0-9]/g, '')
                          .toUpperCase()
                          .slice(0, 10),
                      )
                    }
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('pan')}
                    autoCompleteType="off"
                  />
                </View>
              )}

              {countryCode !== '+91' && flow === 'SIGNUP' && (
                <View style={[Styles.paddingTop25]}>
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
                    maxLength={50}
                    keyboardType="default"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setEmail(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('email')}
                    autoCompleteType="none"
                  />
                </View>
              )}

              {countryCode !== '+91' && flow === 'SIGNUP' && (
                <View
                  style={[
                    Styles.padding8,
                    Styles.marginTop18,
                    Styles.borderRadius16,
                    Styles.backgroundColorChineseGreen,
                    Styles.marginBottom16,
                  ]}
                >
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize10,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                    ]}
                  >
                    As an NRI investor, verification will be done via your email address. You’ll
                    receive an OTP on your registered email. Your phone number will be added without
                    OTP verification.
                  </Text>
                </View>
              )}

              <View style={[Styles.rowCenter, Styles.paddingTop20]}>
                <View
                  style={[
                    Styles.height1,
                    Styles.backgroundColorLightSilver,
                    Styles.width138,
                    Styles.marginRight12,
                  ]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.justifyCenter,
                    Styles.colorDarkSilver,
                  ]}
                >
                  Or
                </Text>
                <View
                  style={[
                    Styles.height1,
                    Styles.backgroundColorLightSilver,
                    Styles.width138,
                    Styles.marginLeft12,
                  ]}
                />
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => _handleGooglebutton()}
                style={[
                  Styles.marginTop16,
                  Styles.borderWidth2,
                  Styles.row,
                  Styles.borderColorDarkPrimary,
                  Styles.paddingVertical14,
                  Styles.borderRadius24,
                  Styles.center,
                ]}
              >
                <Image
                  source={Images.google_icon}
                  style={[Styles.height20, Styles.width20, Styles.marginRight8]}
                />
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                    Styles.rubikMedium,
                  ]}
                >
                  Continue with Google
                </Text>
              </TouchableOpacity>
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
                  disabled={
                    loginType === 'mobile'
                      ? countryCode === '+91' && phone.length !== 10
                      : pan.trim().length !== 10
                  }
                  onPress={() => _handlePrimaryButton()}
                  label={'Verify'}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Signup;
