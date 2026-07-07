/* File : verify-otp.tsx
 * Description : verify otp screen for app
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */
import React, { useRef, useState, useEffect, useContext } from 'react';
import { View, Text, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { OtpInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { Keyboard } from 'react-native';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import { AuthContext } from '../../../Navigator/router';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  'create-pin': { refresh_token: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type VerifyOtpRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type VerifyOtpRouteProps = {
  route: VerifyOtpRouteProp;
};

const VerifyOtp: React.FC<VerifyOtpRouteProps> = (props: VerifyOtpRouteProps) => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const { lock } = useContext(AuthContext);

  // reference declarations
  const OtpRef = useRef<{ clear: () => void; focus: () => void; blur: () => void } | null>(null);

  // useStates declarations
  const [loginType] = useState<string>(props?.route?.params?.loginType);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(30);

  useEffect(() => {
    setTimeout(() => {
      setApiLoading(false);
    }, 300);
  }, []);

  useEffect(() => {
    setOtpError('');
    if (otp.length === 4) {
      Keyboard.dismiss();
    }
  }, [otp]);

  // callback - reset invalid otp variable
  useEffect(() => {
    if (invalidPin === true) {
      setTimeout(() => {
        setInvalidPin(false);
      }, 900);
    }
  }, [invalidPin]);

  // resend timer
  useEffect(() => {
    if (timer > 0) {
      setTimeout(() => setTimer(timer - 1), 1000);
    }
  }, [timer]);

  //handling set otp
  const _handlePin = (status, otp) => {
    setOtp(otp);
    if (status) {
      OtpRef.current?.blur();
    }
  };

  //handling resend otp
  const _resendOTP = () => {
    setTimer(30);
    _getOtp();
  };

  //validating otp
  const _validatePin = () => {
    if (otp.length != 4) {
      setOtpError('Invalid PIN');
      setInvalidPin(true); //? Clear otp-Input-field
      return false;
    }
    return true;
  };

  //handling button
  const _handlePrimaryButton = () => {
    const valid = _validatePin();
    if (valid) {
      _verifyOtp();
    }
  };

  async function _verifyOtp() {
    setApiLoading(true);
    const get = false;
    const api = 'auth/verify-otp';
    const token = null;
    const params = {
      country_code: props.route?.params?.countryCode ?? '+91',
      phone_number: loginType === 'mobile' ? props.route?.params?.phone ?? '' : null,
      pan_number: loginType === 'pan' ? (props.route?.params?.pan ?? '').toUpperCase() : null,
      auth_type: loginType, // "mobile" or "pan"
      otp: otp ?? '',
      otp_type: props.route?.params?.data === 'RESET_PIN' ? 'RESET' : 'AUTH', // "AUTH" or "RESET"
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        // ===== NEW: route on mpin_created / otp_type from the verify-otp response =====
        // store the token returned by verify-otp (used for set-mpin / verify-mpin)
        await EncryptedStorage.setItem('@REFRESH_TOKEN', response?.data?.refresh_token);
        const mpinCreated = response?.data?.mpin_created;
        if (params.otp_type === 'RESET') {
          // forgot-PIN flow → set a new MPIN
          navigation.replace('set-pin', {
            token: response?.data?.refresh_token,
            type: 'RESET_PIN',
            loginType: loginType,
          });
        } else if (mpinCreated) {
          // returning user who already has an MPIN → go to verify MPIN
          navigation.popToTop();
          lock();
        } else {
          // first-time user → create MPIN
          navigation.replace('set-pin', {
            token: response?.data?.refresh_token,
            loginType: loginType,
          });
        }
        // ===== ORIGINAL CODE (commented out) =====
        // if (response?.data?.is_auth_configured) {
        //   await EncryptedStorage.setItem('@REFRESH_TOKEN', response?.data?.refresh_token);
        //   await EncryptedStorage.setItem('@ACCESS_TOKEN', response?.data?.access_token);
        //   if (params.otp_type === 'RESET_PIN') {
        //     navigation.replace('set-pin', {
        //       token: response?.data?.refresh_token,
        //       type: params?.otp_type,
        //       temp_token: response?.data?.temp_token,
        //       loginType: loginType,
        //     });
        //   } else {
        //     navigation.popToTop();
        //     lock();
        //   }
        // } else {
        //   navigation.replace('set-pin', {
        //     token: response?.data?.refresh_token,
        //     type: params?.otp_type,
        //     loginType: loginType,
        //   });
        // }
      } else {
        OtpRef.current?.clear();
        setOtp('');
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  async function _getOtp() {
    const get = false;
    const api = 'auth/resend-otp';
    const token = null;
    const params = {
      country_code: props.route?.params?.countryCode ?? '+91',
      phone_number: loginType === 'mobile' ? props.route?.params?.phone ?? '' : null,
      pan_number: loginType === 'pan' ? (props.route?.params?.pan ?? '').toUpperCase() : null,
      auth_type: loginType, // "mobile" or "pan"
      otp_type: props.route?.params?.data === 'RESET_PIN' ? 'RESET' : 'AUTH', // "AUTH" or "RESET"
      // country_code: props.route?.params?.countryCode ?? '+91',
      // phone_number: props.route?.params?.phone ?? '',
      // otp_type: props.route?.params?.data,
      // email: props.route?.params?.email ?? '',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        Toast.show({ type: 'success', text1: 'OTP sent successfully' });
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
    <SafeAreaView style={[Styles.flexOne]} edges={myEdges}>
      {/* status bar */}
      <Statusbar type={1} />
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
            <View style={[Styles.paddingTop25, Styles.paddingBottom16]}>
              <Text
                style={[
                  Styles.fontSize28,
                  Styles.lineHeight36,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Almost There!
              </Text>
              <Text
                style={[
                  Styles.fontSize28,
                  Styles.lineHeight36,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Enter the Code
              </Text>
            </View>

            <OtpInput
              label={'Enter OTP'}
              isMandatory={true}
              error={otpError}
              pinInvalid={invalidPin} //? props to handle clear otp-Input-field
              inputRef={OtpRef}
              onFocus={() => null}
              autoFocus={true}
              is_timer={true}
              time={timer}
              onChangeValue={_handlePin}
            />

            <View style={[Styles.row, Styles.marginTopMinus12]}>
              <View>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Didn’t get an OTP?{' '}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={timer != 0}
                onPress={() => _resendOTP()}
              >
                <Text
                  style={[
                    timer != 0 ? Styles.colorGreyOpacity80 : Styles.colorPrimary,
                    Styles.fontSize12,
                    Styles.rubikRegular,
                    Styles.lineHeight16,
                  ]}
                >
                  Resend OTP
                </Text>
              </TouchableOpacity>
              {/* )} */}
            </View>
          </ScrollView>

          <View style={[Styles.marginBottom24]}>
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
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
                disabled={otp.length != 4}
                onPress={() => _handlePrimaryButton()}
                label={'Continue'}
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default VerifyOtp;
