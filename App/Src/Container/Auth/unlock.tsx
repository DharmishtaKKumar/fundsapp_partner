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
import { AuthContext } from '../../../Navigator/router';
import { Store } from '../../../Store';
import { _getProfile } from '../../../Helper/api';

const Unlock: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();
  const { signIn } = useContext(AuthContext);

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
    // setApiLoading(true);
    const valid = _validatePin();
    if (valid) {
      // _verifyPIN();
      _mockAPI();
    } else {
      setApiLoading(false);
    }
  };

  async function _mockAPI() {
    await EncryptedStorage.setItem('@ACCESS_TOKEN', 'mock_access_token');
    Store.dispatch({ type: 'SIGN_IN', payload: 'mock_access_token' });
    signIn();
  }

  
  async function _verifyPIN() {
    const refreshToken = await EncryptedStorage.getItem('@REFRESH_TOKEN');

    const get = false;
    const api = 'auth/verify-pin';
    const token = refreshToken;
    const params = {
      pin: pin,
      refresh_token: refreshToken,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        await EncryptedStorage.setItem('@ACCESS_TOKEN', response?.data?.access_token);
        Store.dispatch({ type: 'SIGN_IN', payload: response?.data?.access_token });
        if (response?.data?.is_risk_completed == false) {
          navigation.replace('riskProfile');
        } else {
          signIn();
        }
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
