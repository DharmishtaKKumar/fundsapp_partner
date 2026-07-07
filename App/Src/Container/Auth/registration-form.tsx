/* File : registration-form.tsx
 * Description : registration form screen
 * Author URI : https://evoqins.com
 * Version : v1.0
 */
/* File : registration-form.tsx
 * Description : registration form screen
 * Author URI : https://evoqins.com
 * Version : v1.0
 */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Styles } from '../../../Theme';
import { COLORS, CONSTANTS } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { CustomTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { AboutRegistrationModal } from '../../Components/Modals';
import { myEdges } from '../../../Helper/type-models';
import { Statusbar } from '../../Components/StatusBar';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

type RegistrationRouteProp = RouteProp<any, any>;

type RegistrationRouteProps = {
  route: RegistrationRouteProp;
};

const RegistrationForm: React.FC<RegistrationRouteProps> = (props: RegistrationRouteProps) => {
  const navigation = useNavigation<any>();
  const [loginType] = useState<string>(props?.route?.params?.loginType);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [arnNumber, setArnNumber] = useState('');
  const [euin, setEuin] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [code, setCode] = useState('');
  const [emailId, setEmailId] = useState('');
  const [arnError, setArnError] = useState('');
  const [euinError, setEuinError] = useState('');
  const [gstError, setGstError] = useState('');
  const [partnerNameError, setPartnerNameError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showAboutModal, setShowAboutModal] = useState(false);

  const _onBlurAnimation = () => setFocusId('');
  const _onFocusAnimation = (val: string) => setFocusId(val);

  const isFormValid =
    arnNumber.trim().length >= 1 &&
    euin.trim().length >= 1 &&
    gstNumber.trim().length >= 1 &&
    partnerName.trim().length >= 1 &&
    code.trim().length >= 1 &&
    emailId.trim().length >= 1;

  const requiredMsg = 'At least one character is required';

  useEffect(() => setArnError(''), [arnNumber]);
  useEffect(() => setEuinError(''), [euin]);
  useEffect(() => setGstError(''), [gstNumber]);
  useEffect(() => setPartnerNameError(''), [partnerName]);
  useEffect(() => setCodeError(''), [code]);
  useEffect(() => setEmailError(''), [emailId]);

  const _validate = (): boolean => {
    let valid = true;
    if (arnNumber.trim().length < 1) {
      setArnError(requiredMsg);
      valid = false;
    }
    if (euin.trim().length < 1) {
      setEuinError(requiredMsg);
      valid = false;
    }
    if (gstNumber.trim().length < 1) {
      setGstError(requiredMsg);
      valid = false;
    }
    if (partnerName.trim().length < 1) {
      setPartnerNameError(requiredMsg);
      valid = false;
    }
    if (code.trim().length < 1) {
      setCodeError(requiredMsg);
      valid = false;
    }
    if (emailId.trim().length < 1) {
      setEmailError(requiredMsg);
      valid = false;
    }
    return valid;
  };

  const _handleContinue = () => {
    if (!_validate()) return;
    _register();
    // ===== ORIGINAL CODE (commented out) =====
    // navigation.navigate('application-submitted', { loginType: loginType });
  };

  // ===== NEW: backend call — POST form/register (Bearer access_token) =====
  async function _register() {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'form/register';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {
      arn: arnNumber,
      euin: euin,
      gst: gstNumber,
      name: partnerName,
      code: code,
      email: emailId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.navigate('application-submitted', { loginType: loginType });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  const inputProps = {
    type: 0 as const,
    isMandatory: true,
    prefix: null,
    suffix: null,
    editable: true,
    focusId,
    secureTextEntry: false as const,
    returnKeyType: 'done' as const,
    keyboardType: 'default' as const,
    autoCapitalize: 'none' as const,
    autoFocus: false,
    onBlur: _onBlurAnimation,
    autoCompleteType: 'off',
  };

  return (
    <SafeAreaView style={[Styles.flexOne]} edges={myEdges}>
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ImageBackground
          source={Images.background_gradient}
          style={[Styles.fullWidth, Styles.fullHeight]}
        >
          <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <View style={[Styles.rowCenter, Styles.spaceBetween]}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.goBack()}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={[Styles.marginRight12]}
              >
                <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShowAboutModal(true)}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              >
                <Icon name="about_us" size={CONSTANTS.Width24} color={COLORS.BLACK} />
              </TouchableOpacity>
            </View>
            <ScrollView
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps="always"
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.flexGrowOne]}
              overScrollMode="never"
            >
              <View style={[Styles.paddingTop25]}>
                <Text
                  style={[
                    Styles.fontSize24,
                    Styles.lineHeight32,
                    Styles.rubikSemibold,
                    Styles.letterSpacing,
                    Styles.colorCynder,
                  ]}
                >
                  Registration Form
                </Text>
              </View>

              <View style={[Styles.paddingTop25]}>
                <CustomTextInput
                  id="arn"
                  {...inputProps}
                  label="ARN number"
                  value={arnNumber}
                  error={arnError}
                  placeHolder="ARN number"
                  maxLength={50}
                  onChangeText={setArnNumber}
                  onFocus={() => _onFocusAnimation('arn')}
                />
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="euin"
                  {...inputProps}
                  label="EUIN"
                  value={euin}
                  error={euinError}
                  placeHolder="EUIN"
                  maxLength={50}
                  onChangeText={setEuin}
                  onFocus={() => _onFocusAnimation('euin')}
                />
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="gst"
                  {...inputProps}
                  label="GST Number"
                  value={gstNumber}
                  error={gstError}
                  placeHolder="GST Number"
                  maxLength={50}
                  onChangeText={setGstNumber}
                  onFocus={() => _onFocusAnimation('gst')}
                />
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="partnerName"
                  {...inputProps}
                  label="Partner name"
                  value={partnerName}
                  error={partnerNameError}
                  placeHolder="Partner name"
                  maxLength={100}
                  onChangeText={setPartnerName}
                  onFocus={() => _onFocusAnimation('partnerName')}
                />
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="code"
                  {...inputProps}
                  label="Code"
                  value={code}
                  error={codeError}
                  placeHolder="Code"
                  maxLength={50}
                  onChangeText={setCode}
                  onFocus={() => _onFocusAnimation('code')}
                />
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="emailId"
                  {...inputProps}
                  label="Email ID"
                  value={emailId}
                  error={emailError}
                  placeHolder="Email ID"
                  maxLength={100}
                  keyboardType="email-address"
                  onChangeText={setEmailId}
                  onFocus={() => _onFocusAnimation('emailId')}
                />
              </View>
            </ScrollView>

            <View style={[Styles.marginBottom24, Styles.marginTop16]}>
              <PrimaryButton
                loading={apiLoading}
                type={2}
                disabled={!isFormValid}
                onPress={_handleContinue}
                label="Continue"
              />
            </View>
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
      <AboutRegistrationModal show={showAboutModal} onClose={() => setShowAboutModal(false)} />
    </SafeAreaView>
  );
};

export default RegistrationForm;
// import React, { useState, useEffect } from 'react';
// import { View, Text, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import { Styles } from '../../../Theme';
// import { COLORS, CONSTANTS } from '../../../Theme';
// import Images from '../../../Assets/Images';
// import Icon from '../../../Assets/icon';
// import { CustomTextInput } from '../../Components/TextInputs';
// import { PrimaryButton } from '../../Components/Buttons';
// import { AboutRegistrationModal } from '../../Components/Modals';
// import { myEdges } from '../../../Helper/type-models';
// import { Statusbar } from '../../Components/StatusBar';
// // import { AuthContext } from '../../../Navigator/router';
// import { RouteProp, useNavigation } from '@react-navigation/native';

// // Define the type for navigation props
// type RegistrationRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// // Define the type for component props
// type RegistrationRouteProps = {
//   route: RegistrationRouteProp;
// };

// const RegistrationForm: React.FC<RegistrationRouteProps> = (props: RegistrationRouteProps) => {
//   const navigation = useNavigation();
//   const [loginType] = useState<string>(props?.route?.params?.loginType);
//   const [focusId, setFocusId] = useState<string>('');
//   const [arnNumber, setArnNumber] = useState('');
//   const [euin, setEuin] = useState('');
//   const [gstNumber, setGstNumber] = useState('');
//   const [partnerName, setPartnerName] = useState('');
//   const [code, setCode] = useState('');
//   const [emailId, setEmailId] = useState('');
//   const [arnError, setArnError] = useState('');
//   const [euinError, setEuinError] = useState('');
//   const [gstError, setGstError] = useState('');
//   const [partnerNameError, setPartnerNameError] = useState('');
//   const [codeError, setCodeError] = useState('');
//   const [emailError, setEmailError] = useState('');
//   const [showAboutModal, setShowAboutModal] = useState(false);

//   const _onBlurAnimation = () => setFocusId('');
//   const _onFocusAnimation = (val: string) => setFocusId(val);
//   // const { signIn } = useContext(AuthContext);

//   const isFormValid =
//     arnNumber.trim().length >= 1 &&
//     euin.trim().length >= 1 &&
//     gstNumber.trim().length >= 1 &&
//     partnerName.trim().length >= 1 &&
//     code.trim().length >= 1 &&
//     emailId.trim().length >= 1;

//   const requiredMsg = 'At least one character is required';

//   useEffect(() => setArnError(''), [arnNumber]);
//   useEffect(() => setEuinError(''), [euin]);
//   useEffect(() => setGstError(''), [gstNumber]);
//   useEffect(() => setPartnerNameError(''), [partnerName]);
//   useEffect(() => setCodeError(''), [code]);
//   useEffect(() => setEmailError(''), [emailId]);

//   const _validate = (): boolean => {
//     let valid = true;
//     if (arnNumber.trim().length < 1) {
//       setArnError(requiredMsg);
//       valid = false;
//     }
//     if (euin.trim().length < 1) {
//       setEuinError(requiredMsg);
//       valid = false;
//     }
//     if (gstNumber.trim().length < 1) {
//       setGstError(requiredMsg);
//       valid = false;
//     }
//     if (partnerName.trim().length < 1) {
//       setPartnerNameError(requiredMsg);
//       valid = false;
//     }
//     if (code.trim().length < 1) {
//       setCodeError(requiredMsg);
//       valid = false;
//     }
//     if (emailId.trim().length < 1) {
//       setEmailError(requiredMsg);
//       valid = false;
//     }
//     return valid;
//   };

//   const _handleContinue = () => {
//     if (!_validate()) return;
//     // setShowAboutModal(true);
//     // signIn();
//     navigation.navigate('application-submitted', { loginType: loginType });
//   };

//   const inputProps = {
//     type: 0 as const,
//     isMandatory: true,
//     prefix: null,
//     suffix: null,
//     editable: true,
//     focusId,
//     secureTextEntry: false as const,
//     returnKeyType: 'done' as const,
//     keyboardType: 'default' as const,
//     autoCapitalize: 'none' as const,
//     autoFocus: false,
//     onBlur: _onBlurAnimation,
//     autoCompleteType: 'off',
//   };

//   return (
//     <SafeAreaView style={[Styles.flexOne]} edges={myEdges}>
//       <Statusbar type={1} />
//       <View style={[Styles.flexOne]}>
//         <ImageBackground
//           source={Images.background_gradient}
//           style={[Styles.fullWidth, Styles.fullHeight]}
//         >
//           <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
//             <View style={[Styles.rowCenter, Styles.spaceBetween]}>
//               <TouchableOpacity
//                 activeOpacity={0.8}
//                 onPress={() => navigation.goBack()}
//                 hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
//                 style={[Styles.marginRight12]}
//               >
//                 <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
//               </TouchableOpacity>
//               <TouchableOpacity
//                 activeOpacity={0.8}
//                 onPress={() => setShowAboutModal(true)}
//                 hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
//               >
//                 <Icon name="about_us" size={CONSTANTS.Width24} color={COLORS.BLACK} />
//               </TouchableOpacity>
//             </View>
//             <ScrollView
//               style={[Styles.flexOne]}
//               keyboardShouldPersistTaps="always"
//               bounces={false}
//               showsVerticalScrollIndicator={false}
//               contentContainerStyle={[Styles.flexGrowOne]}
//               overScrollMode="never"
//             >
//               <View style={[Styles.paddingTop25]}>
//                 <Text
//                   style={[
//                     Styles.fontSize24,
//                     Styles.lineHeight32,
//                     Styles.rubikSemibold,
//                     Styles.letterSpacing,
//                     Styles.colorCynder,
//                   ]}
//                 >
//                   Registration Form
//                 </Text>
//               </View>

//               <View style={[Styles.paddingTop25]}>
//                 <CustomTextInput
//                   id="arn"
//                   {...inputProps}
//                   label="ARN number"
//                   value={arnNumber}
//                   error={arnError}
//                   placeHolder="ARN number"
//                   maxLength={50}
//                   onChangeText={setArnNumber}
//                   onFocus={() => _onFocusAnimation('arn')}
//                 />
//               </View>
//               <View style={[Styles.paddingTop16]}>
//                 <CustomTextInput
//                   id="euin"
//                   {...inputProps}
//                   label="EUIN"
//                   value={euin}
//                   error={euinError}
//                   placeHolder="EUIN"
//                   maxLength={50}
//                   onChangeText={setEuin}
//                   onFocus={() => _onFocusAnimation('euin')}
//                 />
//               </View>
//               <View style={[Styles.paddingTop16]}>
//                 <CustomTextInput
//                   id="gst"
//                   {...inputProps}
//                   label="GST Number"
//                   value={gstNumber}
//                   error={gstError}
//                   placeHolder="GST Number"
//                   maxLength={50}
//                   onChangeText={setGstNumber}
//                   onFocus={() => _onFocusAnimation('gst')}
//                 />
//               </View>
//               <View style={[Styles.paddingTop16]}>
//                 <CustomTextInput
//                   id="partnerName"
//                   {...inputProps}
//                   label="Partner name"
//                   value={partnerName}
//                   error={partnerNameError}
//                   placeHolder="Partner name"
//                   maxLength={100}
//                   onChangeText={setPartnerName}
//                   onFocus={() => _onFocusAnimation('partnerName')}
//                 />
//               </View>
//               <View style={[Styles.paddingTop16]}>
//                 <CustomTextInput
//                   id="code"
//                   {...inputProps}
//                   label="Code"
//                   value={code}
//                   error={codeError}
//                   placeHolder="Code"
//                   maxLength={50}
//                   onChangeText={setCode}
//                   onFocus={() => _onFocusAnimation('code')}
//                 />
//               </View>
//               <View style={[Styles.paddingTop16]}>
//                 <CustomTextInput
//                   id="emailId"
//                   {...inputProps}
//                   label="Email ID"
//                   value={emailId}
//                   error={emailError}
//                   placeHolder="Email ID"
//                   maxLength={100}
//                   keyboardType="email-address"
//                   onChangeText={setEmailId}
//                   onFocus={() => _onFocusAnimation('emailId')}
//                 />
//               </View>
//             </ScrollView>

//             <View style={[Styles.marginBottom24, Styles.marginTop16, Styles.paddingBottom16]}>
//               <PrimaryButton
//                 loading={false}
//                 type={2}
//                 disabled={!isFormValid}
//                 onPress={_handleContinue}
//                 label="Continue"
//               />
//             </View>
//           </View>
//         </ImageBackground>
//       </View>
//       <AboutRegistrationModal show={showAboutModal} onClose={() => setShowAboutModal(false)} />
//     </SafeAreaView>
//   );
// };

// export default RegistrationForm;
