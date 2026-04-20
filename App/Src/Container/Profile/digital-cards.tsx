/* File :digital-cards.tsx
 * Description : digital-cards screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  Image,
  TouchableOpacity,
  Platform,
  Keyboard,
  PermissionsAndroid,
  ImageStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { CustomTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { ImageSelectModal } from '../../Components/Modals';
import { AwsService } from '../../../Service';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'card-preview': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const DigitalCards: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [focusId, setFocusId] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [companyNameError, setCompanyNameError] = useState<string>('');
  const [partnerName, setPartnerName] = useState<string>('');
  const [partnerNameError, setPartnerNameError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [webLink, setWebLink] = useState<string>('');
  const [webLinkError, setWebLinkError] = useState<string>('');
  const [accountLink, setAccountLink] = useState<string>('');
  const [accountLinkError, setAccountLinkError] = useState<string>('');
  const [logo, setLogo] = useState<string>('');
  const [selectModalVisible, setSelectModalVisible] = useState(false);

  const _onBlurAnimation = () => setFocusId('');
  const _onFocusAnimation = (val: string) => setFocusId(val);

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

  const isFormValid =
    companyName.trim().length >= 1 &&
    partnerName.trim().length >= 1 &&
    email.trim().length >= 1 &&
    phoneNumber.trim().length >= 1 &&
    webLink.trim().length >= 1 &&
    accountLink.trim().length >= 1;

  // reset error
  useEffect(() => {
    setCompanyNameError('');
  }, [companyName]);

  useEffect(() => {
    setPartnerNameError('');
  }, [partnerName]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  useEffect(() => {
    setPhoneNumberError('');
  }, [phoneNumber]);

  useEffect(() => {
    setWebLinkError('');
  }, [webLink]);

  useEffect(() => {
    setAccountLinkError('');
  }, [accountLink]);

  const _validate = (): boolean => {
    let valid = true;
    if (companyName.trim().length < 1) {
      setCompanyNameError('Please enter company name.');
      valid = false;
    }
    if (partnerName.trim().length < 1) {
      setPartnerNameError('Please enter partner name.');
      valid = false;
    }
    if (email.trim().length < 1) {
      setEmailError('Please enter email');
      valid = false;
    }
    if (phoneNumber.trim().length < 1) {
      setPhoneNumberError('Please enter phone number.');
      valid = false;
    }
    if (webLink.trim().length < 1) {
      setWebLinkError('Please enter website link.');
      valid = false;
    }
    if (accountLink.trim().length < 1) {
      setAccountLinkError('Please enter account opening link.');
      valid = false;
    }
    return valid;
  };

  // Function - handle logo upload
  const _handleImageSelector = () => {
    Keyboard.dismiss();
    setSelectModalVisible(true);
  };

  const _handleImageModalClose = () => {
    setSelectModalVisible(false);
  };

  const _handleImageSelect = (selectedSource: number) => {
    if (selectedSource == 1) {
      _handleCamera();
    } else if (selectedSource == 2) {
      _handleFileSelection();
    }
  };

  async function _handleCamera() {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
        title: 'Camera Permission',
        message: 'We need access to your camera to take pictures',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      });

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Camera permission denied');
        return;
      }
    }

    const options = {
      mediaType: 'photo' as const,
      includeBase64: false,
      quality: 0.9 as const,
      saveToPhotos: true,
    };

    const result = await launchCamera(options);

    if (result.didCancel) {
      console.log('User cancelled camera');
      return;
    }
    if (result.errorCode) {
      console.log('Camera error:', result.errorMessage);
      return;
    }

    const asset = result.assets?.[0];
    if (!asset) return;

    const file = {
      name: asset.fileName || 'photo.jpg',
      uri: asset.uri,
      type: asset.type,
    };

    if (asset.fileSize && asset.fileSize > 5000000) {
      console.log('File size exceeds 5MB');
    } else {
      _uploadFile(file);
    }
  }

  async function _handleFileSelection() {
    setSelectModalVisible(false);
    const options = {
      saveToPhotos: true,
      mediaType: 'photo' as const,
      includeBase64: false,
    };

    try {
      setTimeout(
        async () => {
          const document = await launchImageLibrary(options);
          if (document?.assets?.[0]) {
            const file = {
              name: document.assets[0].fileName,
              uri: document.assets[0].uri,
              type: document.assets[0].type,
            };
            if (document.assets[0].fileSize && document.assets[0].fileSize > 5000000) {
              console.log('File size exceeds 5MB');
            } else {
              _uploadFile(file);
            }
          }
        },
        Platform.OS == 'android' ? 0 : 1000,
      );
    } catch (error) {
      console.log('Error selecting image:', error);
    }
  }

  const _uploadFile = async (file: any) => {
    setSelectModalVisible(false);
    setLogo(file.uri);

    const awsParams = {
      key: file.name,
    };

    const AWS_URL = 'https://your-aws-bucket-endpoint.com/upload';

    try {
      const response = await AwsService(awsParams, file, AWS_URL);
      if (response.status === 'ok') {
        console.log('Logo uploaded successfully:', file.uri);
      } else {
        console.log('AWS upload failed:', response.message);
      }
    } catch (err) {
      console.log('Error uploading logo to AWS:', err);
    }
  };

  const _handleRemoveLogo = () => {
    setLogo('');
  };

  // Function - handle continue
  const _handleContinue = () => {
    const valid = _validate();
    if (valid == true) {
      navigation.navigate('card-preview');
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <HeaderTab
              navigationEnabled={true}
              type={2}
              screen_name={'Digital visiting card'}
              icon={false}
            />
          </View>
          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            contentContainerStyle={[Styles.paddingBottom50]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="company-name"
                {...inputProps}
                label="Company name"
                value={companyName}
                error={companyNameError}
                placeHolder="Company name"
                maxLength={50}
                onChangeText={(val: any) => setCompanyName(val)}
                onFocus={() => _onFocusAnimation('company-name')}
              />
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorDarkCharcoal,
                  Styles.marginBottom4,
                ]}
              >
                Logo <Text style={[Styles.colorLavaRed]}>*</Text>
              </Text>
              <View style={[Styles.row, Styles.alignItemsFlexEnd]}>
                {logo ? (
                  <View style={[Styles.row]}>
                    <Image
                      source={{ uri: logo }}
                      style={[
                        Styles.Width72 as ImageStyle,
                        Styles.height72 as ImageStyle,
                        Styles.marginRight12 as ImageStyle,
                        { borderRadius: 8 },
                      ]}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      onPress={_handleRemoveLogo}
                      style={[
                        Styles.backgroundColorLightLavaRed,
                        Styles.heightWidth16,
                        Styles.marginLeftMinus8,
                        Styles.marginTopMinus4,
                        Styles.center,
                        Styles.borderRadius12,
                      ]}
                    >
                      <Icon
                        name={'close'}
                        size={CONSTANTS.Width12}
                        color={COLORS.PURE_WHITE}
                        style={[Styles.alignSelfCenter]}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <>
                    <Image
                      source={Images.image}
                      style={[
                        Styles.Width72 as ImageStyle,
                        Styles.height72 as ImageStyle,
                        Styles.marginRight12 as ImageStyle,
                      ]}
                      resizeMode="contain"
                    />
                    <TouchableOpacity onPress={_handleImageSelector}>
                      <Text
                        style={[
                          Styles.rubicMedium,
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.colorPrimary,
                          Styles.dottedUnderlinePrimary,
                          Styles.marginBottom4,
                        ]}
                      >
                        Upload logo
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="partner-name"
                {...inputProps}
                label="Partner name"
                value={partnerName}
                error={partnerNameError}
                placeHolder="Partner name"
                maxLength={50}
                onChangeText={(val: any) => setPartnerName(val)}
                onFocus={() => _onFocusAnimation('partner-name')}
              />
            </View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="email"
                {...inputProps}
                label="Email"
                value={email}
                error={emailError}
                placeHolder="Email"
                maxLength={50}
                onChangeText={(val: any) => setEmail(val)}
                onFocus={() => _onFocusAnimation('email')}
              />
            </View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="phone-number"
                {...inputProps}
                label="Phone number"
                value={phoneNumber}
                error={phoneNumberError}
                placeHolder="Phone number"
                maxLength={50}
                onChangeText={(val: any) => setPhoneNumber(val)}
                onFocus={() => _onFocusAnimation('phone-number')}
              />
            </View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="website-link"
                {...inputProps}
                label="Website link"
                value={webLink}
                error={webLinkError}
                placeHolder="Website link"
                maxLength={50}
                onChangeText={(val: any) => setWebLink(val)}
                onFocus={() => _onFocusAnimation('website-link')}
              />
            </View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id="account-link"
                {...inputProps}
                label="Account opening link"
                value={accountLink}
                error={accountLinkError}
                placeHolder="Account opening link"
                maxLength={50}
                onChangeText={(val: any) => setAccountLink(val)}
                onFocus={() => _onFocusAnimation('account-link')}
              />
            </View>
          </ScrollView>
          <View style={[Styles.margin16]}>
            <PrimaryButton
              loading={false}
              type={2}
              disabled={!isFormValid}
              onPress={_handleContinue}
              is_regular={true}
              label="Preview card"
            />
          </View>
        </ImageBackground>
      </View>
      {selectModalVisible && (
        <ImageSelectModal
          show={selectModalVisible}
          onClose={_handleImageModalClose}
          onSelect={_handleImageSelect as any}
        />
      )}
    </SafeAreaView>
  );
};

export default DigitalCards;
