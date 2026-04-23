/* File : add-client.tsx
 * Description : Add client screen
 * Version : v1.0
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { CustomTextInput } from '../../Components/TextInputs';
import { RadioGroup } from '../../Components/Form-Elements';
import { PrimaryButton } from '../../Components/Buttons';
import { OrderSuccessModal } from '../../Components/Modals';

type RootStackParamList = Record<string, undefined>;
type NavigationType = StackNavigationProp<RootStackParamList>;

const INVESTOR_TYPES = [
  { id: 1, name: 'HNI' },
  { id: 2, name: 'Retail investor' },
  { id: 3, name: 'Corporate' },
  { id: 4, name: 'NRI' },
];

function AddClient(): React.JSX.Element {
  const navigation = useNavigation<NavigationType>();

  const [investorType, setInvestorType] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [pan, setPan] = useState('');

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [errors, setErrors] = useState({
    investorType: '',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    pan: '',
  });

  const _goBack = () => navigation.goBack();

  const _validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const _validatePan = (value: string) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(value.toUpperCase());
  };

  const _validateMobile = (value: string) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(value);
  };

  const _validate = () => {
    const newErrors = {
      investorType: '',
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      pan: '',
    };
    let isValid = true;

    if (investorType === 0) {
      newErrors.investorType = 'Please select investor type';
      isValid = false;
    }

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
      isValid = false;
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!_validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    }

    if (!mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
      isValid = false;
    } else if (!_validateMobile(mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
      isValid = false;
    }

    if (!pan.trim()) {
      newErrors.pan = 'PAN number is required';
      isValid = false;
    } else if (!_validatePan(pan)) {
      newErrors.pan = 'Please enter a valid PAN (e.g. ABCDE1234F)';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const _handleGenerateKYC = () => {
    if (_validate()) {
      setShowSuccessModal(true);
    }
  };

  const _handleSuccessClose = () => {
    setShowSuccessModal(false);
    _goBack();
  };

  const _handleCancel = () => {
    _goBack();
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.PURE_WHITE} />

      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps="always"
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
            contentContainerStyle={{ flexGrow: 1 }}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              {/* Header */}
              <View style={[Styles.rowCenter]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={Styles.marginRight8}
                >
                  <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
                </TouchableOpacity>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorCynder,
                  ]}
                >
                  Add client
                </Text>
              </View>

              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorIronSideGrey,
                  Styles.marginTop12,
                ]}
              >
                Verify the entered details before submitting.
              </Text>

              {/* Investor type radio */}
              <View style={[Styles.marginTop24]}>
                <RadioGroup
                  label="Choose investor type"
                  data={INVESTOR_TYPES}
                  type={2}
                  selectedItem={investorType}
                  isMandatory={true}
                  onSelectItem={(id: number) => {
                    setInvestorType(id);
                    if (errors.investorType) {
                      setErrors((prev) => ({ ...prev, investorType: '' }));
                    }
                  }}
                />
                {errors.investorType !== '' && (
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize12,
                      Styles.colorLavaRed,
                      Styles.marginTop4,
                    ]}
                  >
                    {errors.investorType}
                  </Text>
                )}
              </View>

              {/* First name */}
              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  type={0}
                  id="firstName"
                  label="First name"
                  placeHolder="Enter first name"
                  isMandatory={true}
                  value={firstName}
                  focusId=""
                  secureTextEntry={false}
                  returnKeyType="next"
                  autoCapitalize="words"
                  autoCompleteType="name"
                  keyboardType="default"
                  error={errors.firstName}
                  prefix={null}
                  suffix={null}
                  onChangeText={(text: string | number) => {
                    setFirstName(String(text));
                    if (errors.firstName) {
                      setErrors((prev) => ({ ...prev, firstName: '' }));
                    }
                  }}
                />
              </View>

              {/* Last name */}
              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  type={0}
                  id="lastName"
                  label="Last name"
                  placeHolder="Enter last name"
                  isMandatory={true}
                  value={lastName}
                  focusId=""
                  secureTextEntry={false}
                  returnKeyType="next"
                  autoCapitalize="words"
                  autoCompleteType="name"
                  keyboardType="default"
                  error={errors.lastName}
                  prefix={null}
                  suffix={null}
                  onChangeText={(text: string | number) => {
                    setLastName(String(text));
                    if (errors.lastName) {
                      setErrors((prev) => ({ ...prev, lastName: '' }));
                    }
                  }}
                />
              </View>

              {/* Email */}
              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  type={0}
                  id="email"
                  label="Email"
                  placeHolder="Enter email address"
                  isMandatory={true}
                  value={email}
                  focusId=""
                  secureTextEntry={false}
                  returnKeyType="next"
                  autoCapitalize="none"
                  autoCompleteType="email"
                  keyboardType="email-address"
                  error={errors.email}
                  prefix={null}
                  suffix={null}
                  onChangeText={(text: string | number) => {
                    setEmail(String(text));
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: '' }));
                    }
                  }}
                />
              </View>

              {/* Mobile number */}
              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  type={0}
                  id="mobile"
                  label="Enter mobile number"
                  placeHolder="Enter 10-digit mobile number"
                  isMandatory={true}
                  value={mobile}
                  focusId=""
                  secureTextEntry={false}
                  returnKeyType="next"
                  autoCapitalize="none"
                  autoCompleteType="tel"
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={errors.mobile}
                  prefix={null}
                  suffix={null}
                  onChangeText={(text: string | number) => {
                    setMobile(String(text));
                    if (errors.mobile) {
                      setErrors((prev) => ({ ...prev, mobile: '' }));
                    }
                  }}
                />
              </View>

              {/* PAN number */}
              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  type={0}
                  id="pan"
                  label="PAN number"
                  placeHolder="Enter PAN number"
                  isMandatory={true}
                  value={pan}
                  focusId=""
                  secureTextEntry={false}
                  returnKeyType="done"
                  autoCapitalize="characters"
                  autoCompleteType="off"
                  keyboardType="default"
                  maxLength={10}
                  error={errors.pan}
                  prefix={null}
                  suffix={null}
                  onChangeText={(text: string | number) => {
                    setPan(String(text).toUpperCase());
                    if (errors.pan) {
                      setErrors((prev) => ({ ...prev, pan: '' }));
                    }
                  }}
                />
              </View>

              <View style={[Styles.marginBottom40]} />
            </View>
          </ScrollView>

          {/* Bottom buttons */}
          <View style={[Styles.padding16]}>
            {React.createElement(PrimaryButton as any, {
              type: 1,
              is_both: true,
              disabled: false,
              loading: false,
              label: '',
              secLabel: 'Cancel',
              primaryLabel: 'Generate KYC',
              onPress: _handleGenerateKYC,
              onPressSec: _handleCancel,
            })}
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
      {showSuccessModal && (
        <OrderSuccessModal
          show={showSuccessModal}
          image_type={1}
          content="KYC Link Sent Successfully"
          message="You have successfully shared the digital KYC link with your client. They can now complete verification and start investing."
          label="Ok"
          type={1}
          btnType={1}
          fromDate=""
          pauseDate=""
          onPress={_handleSuccessClose}
          onClose={_handleSuccessClose}
        />
      )}
    </SafeAreaView>
  );
}

export default AddClient;
