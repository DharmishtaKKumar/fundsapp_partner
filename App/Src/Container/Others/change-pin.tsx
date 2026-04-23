/* File : change-pin.tsx
 * Description : change pin
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, ImageBackground, ScrollView, TouchableOpacity, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { OtpInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { myEdges } from '../../../Helper/type-models';
import { useNavigation } from '@react-navigation/native';
import { Statusbar } from '../../Components/StatusBar';
import Icon from '../../../Assets/icon';
import { OrderSuccessModal } from '../../Components/Modals';

const ChangePin: React.FC = () => {
  //const { signIn } = useContext<AuthContextProps>(AuthContext);
  const navigation = useNavigation();

  // reference declarations
  const currentPinInputRef = useRef<TextInput>(null);
  const newPinInputRef = useRef<TextInput>(null);
  const confirmPinInputRef = useRef<TextInput>(null);

  // useStates declarations
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [currentPin, setCurrentPin] = useState<string>('');
  const [newPin, setNewPin] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');
  const [currentPinError, setCurrentPinError] = useState<string>('');
  const [newPinError, setNewPinError] = useState<string>('');
  const [confirmPinError, setConfirmPinError] = useState<string>('');
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setTimeout(() => {
      setApiLoading(false);
    }, 300);
  }, []);

  useEffect(() => {
    setCurrentPinError('');
  }, [currentPin]);

  useEffect(() => {
    setNewPinError('');
  }, [newPin]);

  useEffect(() => {
    setConfirmPinError('');
    if (confirmPin?.length === 4) {
      Keyboard.dismiss();
    }
  }, [confirmPin]);

  // handling current pin
  const _handleCurrentPin = (status: boolean, pin: string) => {
    setCurrentPin(pin);
    if (status) {
      newPinInputRef.current?.focus();
    }
  };

  // handling new pin
  const _handleNewPin = (status: boolean, pin: string) => {
    setNewPin(pin);
    if (status) {
      confirmPinInputRef.current?.focus();
    }
  };

  //handling confirmation of pin
  const _handleConfirmPin = (status: boolean, pin: string) => {
    setConfirmPin(pin);
  };

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //  pins validation
  const _validatePins = () => {
    if (currentPin.length !== 4) {
      setCurrentPinError('Invalid PIN');
      return false;
    }
    if (newPin.length !== 4) {
      setNewPinError('Invalid PIN');
      return false;
    }
    if (confirmPin.length !== 4) {
      setConfirmPinError('Invalid PIN');
      return false;
    }
    if (newPin === currentPin) {
      setNewPinError('New PIN must be different from current PIN');
      return false;
    }
    if (newPin !== confirmPin) {
      setConfirmPinError('PIN does not match');
      return false;
    }
    return true;
  };

  // configure-pin API
  async function _handlePrimaryButton() {
    setApiLoading(true);
    const is_valid = _validatePins();
    if (is_valid == true) {
      setSuccessModalStatus(true);
      setApiLoading(false);
    } else {
      setApiLoading(false);
    }
  }

  //Function to handle the success modal
  const _handleSuccessModal = () => {
    setSuccessModalStatus(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[Styles.flexOne]} edges={myEdges}>
      {/* status bar */}
      <Statusbar type={1} />

      <View style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.background_gradient}
          style={[Styles.fullWidth, Styles.fullHeight]}
        >
          <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <ScrollView
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.flexGrowOne]}
              overScrollMode={'never'}
            >
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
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
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Change MPIN
                </Text>
              </View>
              <OtpInput
                label={'Enter Current MPIN'}
                isMandatory={true}
                error={currentPinError}
                inputRef={currentPinInputRef}
                onFocus={() => null}
                autoFocus={true}
                is_timer={false}
                onChangeValue={_handleCurrentPin}
              />

              <OtpInput
                label={'Enter New MPIN'}
                isMandatory={true}
                error={newPinError}
                inputRef={newPinInputRef}
                onFocus={() => null}
                autoFocus={false}
                is_timer={false}
                onChangeValue={_handleNewPin}
              />

              <OtpInput
                label={'Confirm New MPIN'}
                isMandatory={true}
                error={confirmPinError}
                inputRef={confirmPinInputRef}
                onFocus={() => null}
                autoFocus={false}
                is_timer={false}
                onChangeValue={_handleConfirmPin}
              />
            </ScrollView>

            <View style={[Styles.marginBottom24]}>
              <PrimaryButton
                loading={apiLoading}
                type={2}
                disabled={currentPin.length < 4 || newPin.length < 4 || confirmPin.length < 4}
                onPress={() => _handlePrimaryButton()}
                label={'Update'}
              />
            </View>
          </View>
        </ImageBackground>
      </View>

      {successModalStatus && (
        <OrderSuccessModal
          show={successModalStatus}
          btnType={1}
          image_type={1}
          content={'MPIN Updated Successfully!'}
          message={'Your MPIN has been changed. Use the new MPIN to login  next time.'}
          label="Ok"
          onClose={() => setSuccessModalStatus(false)}
          onPress={() => _handleSuccessModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default ChangePin;
