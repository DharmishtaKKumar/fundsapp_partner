/* File : add-client.tsx
 * Description : add client screen
 * Version : v1.0
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { CustomTextInput } from '../../Components/TextInputs';
import { StackNavigationProp } from '@react-navigation/stack';
import { KycLinkSuccessModal } from '../../Components/Modals';
import { RadioGroup } from '../../Components/Form-Elements';
import { HeaderTab } from '../../Components/Tabs';
import { PrimaryButton } from '../../Components/Buttons';

const INVESTOR_TYPE = [
  {
    id: 1,
    name: 'HNI',
  },
  {
    id: 2,
    name: 'Retail investor',
  },
  {
    id: 3,
    name: 'Corperate',
  },
  {
    id: 4,
    name: 'NRI',
  },
];

type RootStackParamList = {
  clients: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const AddClient: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [focusId, setFocusId] = useState<string>('');
  const [investorType, setInvestorType] = useState<number>(1);
  // const [investorTypeError, setInvestorTypeError] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [firstNameError, setFirstNameError] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [lastNameError, setLastNameError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [pan, setPan] = useState<string>('');
  const [panError, setPanError] = useState<string>('');

  const firstNameRef = useRef<TextInput>(null);
  const lastNameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const phoneNumberRef = useRef<TextInput>(null);
  const panRef = useRef<TextInput>(null);

  const [kycLinkModal, setKycLinkModal] = useState<boolean>(false);

  useEffect(() => {
    setFirstNameError('');
  }, [firstName]);

  useEffect(() => {
    setLastNameError('');
  }, [lastName]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  useEffect(() => {
    setPhoneNumberError('');
  }, [phoneNumber]);

  useEffect(() => {
    setPanError('');
  }, [pan]);

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  //Function to handle the account type
  const _handleInvestorType = (id: number) => {
    setInvestorType(id);
  };

  // Function - validation
  const _validation = () => {
    const email_regex = /^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,})+$/;
    const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (firstName.length == 0) {
      setFirstNameError('Please enter your first name.');
      return false;
    } else if (lastName.length == 0) {
      setLastNameError('Please enter your last name.');
      return false;
    } else if (email.length == 0) {
      setEmailError('Please enter your email id.');
      return false;
    } else if (!email_regex.test(email)) {
      setEmailError('Please enter valid email id.');
      return false;
    } else if (phoneNumber.length == 0) {
      setPhoneNumberError('Please enter your mobile number.');
      return false;
    } else if (pan.length == 0) {
      setPanError('Please enter PAN.');
      return false;
    } else if (!pan_regex.test(pan)) {
      setPanError('Please enter valid PAN.');
    }
    return true;
  };

  // Function - handle cancel
  const _handleCancel = () => {
    setKycLinkModal(false);
    navigation.goBack();
  };

  // Function - handle generate KYC
  const _handleGenerateKYC = () => {
    const valid = _validation();
    if (valid == true) {
      setKycLinkModal(true);
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <HeaderTab navigationEnabled={true} type={2} screen_name={'Add client'} icon={false} />
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubicLight,
                Styles.colorCynder,
                Styles.marginTop4,
              ]}
            >
              Verify the entered details before submitting.
            </Text>
          </View>
          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            contentContainerStyle={[Styles.paddingBottom50]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.marginTop8, Styles.marginBottom16]}>
              <RadioGroup
                data={INVESTOR_TYPE}
                label={'Choose investor type'}
                isMandatory={true}
                type={2}
                selectedItem={investorType}
                onSelectItem={_handleInvestorType}
              />
            </View>
            <View style={[Styles.marginTop16]}>
              <CustomTextInput
                id="first-name"
                prefix={null}
                suffix={null}
                label="First name"
                value={firstName}
                inputRef={firstNameRef}
                error={firstNameError}
                placeHolder="Enter first name"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={20}
                keyboardType="default"
                autoCapitalize="words"
                autoFocus={false}
                onChangeText={(val: any) => setFirstName(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('first-name')}
                autoCompleteType="none"
                onSubmitEditing={() => lastNameRef.current?.focus()}
              />
            </View>
            <View style={[Styles.marginTop16]}>
              <CustomTextInput
                id="last-name"
                prefix={null}
                suffix={null}
                label="Last name"
                value={lastName}
                inputRef={lastNameRef}
                error={lastNameError}
                placeHolder="Enter last name"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={20}
                keyboardType="default"
                autoCapitalize="words"
                autoFocus={false}
                onChangeText={(val: any) => setLastName(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('last-name')}
                autoCompleteType="none"
                onSubmitEditing={() => emailRef.current?.focus()}
              />
            </View>
            <View style={[Styles.marginTop16]}>
              <CustomTextInput
                id="email"
                prefix={null}
                suffix={null}
                label="Email"
                value={email}
                inputRef={emailRef}
                error={emailError}
                placeHolder="Enter your email"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={20}
                keyboardType="email"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val: any) => setEmail(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('email')}
                autoCompleteType="none"
                onSubmitEditing={() => phoneNumberRef.current?.focus()}
              />
            </View>
            <View style={[Styles.marginTop16]}>
              <CustomTextInput
                id="mob-number"
                prefix={null}
                suffix={null}
                label="Enter mobile number"
                value={phoneNumber}
                inputRef={phoneNumberRef}
                error={phoneNumberError}
                placeHolder="Enter mobile number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={20}
                keyboardType="number-pad"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val: any) => setPhoneNumber(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('mob-number')}
                autoCompleteType="none"
                onSubmitEditing={() => panRef.current?.focus()}
              />
            </View>
            <View style={[Styles.marginTop16]}>
              <CustomTextInput
                id="pan"
                prefix={null}
                suffix={null}
                label="PAN number"
                value={pan}
                inputRef={panRef}
                error={panError}
                placeHolder="PAN number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                maxLength={20}
                keyboardType="default"
                autoCapitalize="characters"
                autoFocus={false}
                onChangeText={(val: any) => setPan(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('pan')}
                autoCompleteType="none"
                onSubmitEditing={() => panRef.current?.focus()}
              />
            </View>
          </ScrollView>
          <View
            style={[
              Styles.paddingVertical10,
              Styles.paddingHorizontal16,
              Styles.backgroundColorWhiteOpacity43,
              Styles.borderTopWidth1,
              Styles.borderColorWhite,
            ]}
          >
            <PrimaryButton
              is_both={true}
              is_margin16={true}
              is_regular={true}
              primaryLabel="Generate KYC"
              secLabel="Cancel"
              onPressSec={_handleCancel}
              onPress={_handleGenerateKYC}
            />
          </View>
        </ImageBackground>
      </View>
      {kycLinkModal && (
        <KycLinkSuccessModal
          show={kycLinkModal}
          status="success"
          onPress={_handleCancel}
          onClose={_handleCancel}
        />
      )}
    </SafeAreaView>
  );
};

export default AddClient;
