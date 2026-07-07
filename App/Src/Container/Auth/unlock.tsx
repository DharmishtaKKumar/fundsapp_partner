/* File : verify-pin.tsx
 * Description : verify pin screen for app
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
import { useNavigation } from '@react-navigation/native';
import { OtpInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { Keyboard } from 'react-native';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import ReactNativeBiometrics from 'react-native-biometrics';
import { AuthContext } from '../../../Navigator/router';
import { Store } from '../../../Store';
import { _getProfile } from '../../../Helper/api';

const Unlock: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();
  const { signIn } = useContext(AuthContext);

  // ===== NEW: biometric instance for the device Face ID / fingerprint prompt =====
  const rnBiometrics = new ReactNativeBiometrics();

  // reference declarations
  const PinRef = useRef<{ clear: () => void; focus: () => void; blur: () => void } | null>(null);

  // useStates declarations
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);

  useEffect(() => {
    setTimeout(() => {
      setApiLoading(false);
    }, 300);
  }, []);

  // ===== NEW: on mount, if biometric was enabled (secure_string saved) prompt biometric login =====
  useEffect(() => {
    _attemptBiometricLogin();
  }, []);

  // ===== NEW: on mount, validate the stored refresh token =====
  useEffect(() => {
    _validateRefreshToken();
  }, []);

  useEffect(() => {
    setPinError('');
    if (pin.length === 4) {
      Keyboard.dismiss();
    }
  }, [pin]);

  // callback - reset invalid pin variable
  useEffect(() => {
    if (invalidPin === true) {
      setTimeout(() => {
        setInvalidPin(false);
      }, 900);
    }
  }, [invalidPin]);

  //handling set pin
  const _handlePin = (status: any, pin: any) => {
    setPin(pin);
    if (status) {
      PinRef?.current?.blur();
    }
  };

  const _forgotMPIN = () => {
    navigation.navigate('forgot-pin');
  };

  //validating pin
  const _validatePin = () => {
    if (pin.length != 4) {
      setPinError('Invalid PIN');
      setInvalidPin(true); //? Clear pin-Input-field
      return false;
    }
    return true;
  };

  //handling button
  const _handlePrimaryButton = () => {
    const valid = _validatePin();
    if (valid) {
      _verifyPIN();
    }
  };

  async function _verifyPIN() {
    setApiLoading(true);
    const refreshToken = await EncryptedStorage.getItem('@REFRESH_TOKEN');

    const get = false;
    // ===== NEW: v1.0 spec — POST /partner/auth/verify-mpin (refresh_token sent as Bearer) =====
    const api = 'auth/verify-mpin';
    // const api = 'auth/verify-pin';
    const token = refreshToken;
    // ===== NEW: v1.0 spec body — only { mpin }; refresh_token goes in the Authorization header =====
    const params = {
      mpin: pin,
    };
    // ===== ORIGINAL CODE (commented out) =====
    // const params = {
    //   pin: pin,
    //   refresh_token: refreshToken,
    // };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        // ===== NEW: store tokens, then switch auth state (unlock & KYC live in different stacks) =====
        await EncryptedStorage.setItem('@ACCESS_TOKEN', response?.data?.access_token);
        await EncryptedStorage.setItem('@REFRESH_TOKEN', response?.data?.refresh_token);
        Store.dispatch({ type: 'SIGN_IN', payload: response?.data?.access_token });

        if (response?.data?.kyc_completed) {
          // KYC fully done → main app (tabs)
          signIn();
        } else {
          // KYC pending → enter the KYC stack; initial-kyc-step resumes at the right step
          // (can't navigate to 'kyc-steps' directly — it's in the SignInStack, switched by state)
          signIn(true);
        }
        // ===== ORIGINAL CODE (commented out) — failed: cross-stack navigate from UnlockStack =====
        // if (response?.data?.kyc_completed) {
        //   navigation.replace('riskProfile'); // not in UnlockStack → "not handled by any navigator"
        // } else {
        //   navigation.replace('kyc-steps', { current_step: nextStep }); // same problem
        // }
      } else {
        setPinError(response?.message ?? 'Invalid PIN');
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // ===== NEW: prompt device biometric, then verify with backend =====
  async function _attemptBiometricLogin() {
    const secureString = await EncryptedStorage.getItem('@BIOMETRIC');
    if (!secureString) return; // biometric not enabled for this user/device
    const { available } = await rnBiometrics.isSensorAvailable();
    if (!available) return; // phone biometric lock not set up
    const { success } = await rnBiometrics.simplePrompt({
      promptMessage: 'Login with biometric',
      fallbackPromptMessage: 'Use MPIN',
    });
    if (success) {
      _verifyBiometric();
    }
  }

  // ===== NEW: backend call — POST auth/verify-biometric  body { secure_string, refresh_token } =====
  async function _verifyBiometric() {
    setApiLoading(true);
    const secureString = await EncryptedStorage.getItem('@BIOMETRIC');
    const refreshToken = await EncryptedStorage.getItem('@REFRESH_TOKEN');
    const get = false;
    const api = 'auth/verify-biometric';
    const token = null;
    const params = {
      secure_string: secureString ?? '',
      refresh_token: refreshToken ?? '',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        await EncryptedStorage.setItem('@ACCESS_TOKEN', response?.data?.access_token);
        // refresh_token rotates on each login — overwrite the stored one
        await EncryptedStorage.setItem('@REFRESH_TOKEN', response?.data?.refresh_token);
        Store.dispatch({ type: 'SIGN_IN', payload: response?.data?.access_token });
        if (response?.data?.is_risk_completed == false) {
          navigation.replace('riskProfile');
        } else {
          signIn();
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

  // ===== NEW: validate the stored refresh token (GET, Bearer only, no body) =====
  async function _validateRefreshToken() {
    const refreshToken = await EncryptedStorage.getItem('@REFRESH_TOKEN');
    // only validate for an existing/returning user — skip for new users (no token saved yet)
    if (!refreshToken) return;
    const get = true;
    const api = 'auth/validate-refresh-token';
    const token = refreshToken; // sent as Authorization: Bearer {refresh_token}
    const params = {};
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response));
      if (response.status_code == 200) {
        // token is still valid
        console.log('[Unlock] Refresh token is valid');
      } else {
        // token invalid / expired
        Toast.show({
          type: 'failure',
          text1: response?.message ?? 'Session expired. Please login again.',
        });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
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
            <View style={[Styles.paddingTop25, Styles.paddingBottom16]}>
              <Text
                style={[
                  Styles.fontSize28,
                  Styles.lineHeight36,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                {"Verify It's You –"}
              </Text>
              <Text
                style={[
                  Styles.fontSize28,
                  Styles.lineHeight36,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Enter Your PIN
              </Text>
            </View>

            <OtpInput
              label={'Enter MPIN'}
              isMandatory={true}
              error={pinError}
              pinInvalid={invalidPin} //? props to handle clear pin-Input-field
              inputRef={PinRef}
              onFocus={() => null}
              autoFocus={true}
              is_timer={false}
              onChangeValue={_handlePin}
            />

            <View style={[Styles.row, pinError.length === 0 && Styles.marginTopMinus12]}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => _forgotMPIN()}>
                <Text
                  style={[
                    Styles.colorPrimary,
                    Styles.fontSize12,
                    Styles.rubikRegular,
                    Styles.lineHeight16,
                  ]}
                >
                  Forgot MPIN?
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
                disabled={pin.length != 4}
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

export default Unlock;
