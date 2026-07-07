/* File :add-arn-details.tsx
 * Description : add ARN details step
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Image,
  Linking,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { CustomTextInput } from '../../Components/TextInputs';
import { ArnAttachmentModal } from '../../Components/Modals';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { Service, AwsService } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, object | undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

type AttachedFile = {
  name: string;
  uri: string;
  type: string;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const AddArnDetails: React.FC = () => {
  const arnRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [arn, setArn] = useState<string>('');
  const [arnError, setArnError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [showAttachModal, setShowAttachModal] = useState<boolean>(false);
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);
  const [attachmentError, setAttachmentError] = useState<string>('');
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>('');

  useEffect(() => {
    setArnError('');
  }, [arn]);

  useEffect(() => {
    if (attachedFile) {
      setAttachmentError('');
    }
  }, [attachedFile]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Validate → upload the ARN certificate to S3 → continue to next kyc step
  const _handleContinue = async () => {
    Keyboard.dismiss();
    if (!_validation()) {
      return;
    }
    console.log('uploaded url : ', uploadedUrl);

    _saveArn();
    // the ARN letter was already uploaded on pick — uploadedUrl holds the S3 URL
    // console.log('ARN certificate url:', uploadedUrl);
    // setApiLoading(true);
    // setTimeout(() => {
    //   setApiLoading(false);
    //   navigation.navigate('kyc-steps', { current_step: 5 });
    // }, 300);
  };

  // update arn value (auto-uppercase for consistency)
  const _onChangeArn = (val: string | number) => {
    const str = typeof val === 'number' ? val.toString() : val;
    setArn(str.toUpperCase());
  };

  // launch camera
  async function _handleCamera() {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
        title: 'Camera Permission',
        message: 'We need access to your camera to capture your ARN letter',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      });
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Camera permission denied');
        return;
      }
    }

    const result = await launchCamera({
      mediaType: 'photo',
      includeBase64: false,
      quality: 0.9,
      saveToPhotos: true,
    });

    if (result.didCancel || result.errorCode) return;
    const asset = result.assets?.[0];
    if (!asset?.uri) return;
    if (asset.fileSize && asset.fileSize > MAX_FILE_SIZE) {
      console.log('File too large');
      return;
    }
    const file = {
      name: asset.fileName || 'arn-letter.jpg',
      uri: asset.uri,
      type: asset.type || 'image/jpeg',
    };
    setAttachedFile(file);
    _uploadArnFile(file); // upload as soon as the image is chosen
  }

  // launch gallery
  async function _handleGallery() {
    const launch = async () => {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
        selectionLimit: 1,
      });
      if (result.didCancel || result.errorCode) return;
      const asset = result.assets?.[0];
      if (!asset?.uri) return;
      if (asset.fileSize && asset.fileSize > MAX_FILE_SIZE) {
        console.log('File too large');
        return;
      }
      const file = {
        name: asset.fileName || 'arn-letter.jpg',
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
      };
      setAttachedFile(file);
      _uploadArnFile(file); // upload as soon as the image is chosen
    };
    // iOS needs a small delay after modal closes before opening the picker
    if (Platform.OS === 'ios') {
      setTimeout(launch, 400);
    } else {
      launch();
    }
  }

  const _onAttachmentSelect = (option: number) => {
    setShowAttachModal(false);
    if (option === 1) {
      _handleCamera();
    } else if (option === 2) {
      _handleGallery();
    }
  };

  const _removeAttachment = () => {
    setAttachedFile(null);
    setUploadedUrl('');
  };

  // ===== NEW: upload the ARN letter — general/upload (get S3 info) + AwsService (upload to S3) =====
  async function _uploadArnFile(file: AttachedFile) {
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    setUploading(true);
    setUploadedUrl('');
    const get = false;
    const api = 'general/upload';
    const token = accessToken;
    const params = {
      type: 'PARTNER',
      file: file.name,
      is_public: true,
    };
    try {
      // 1) ask the backend for the S3 upload info
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code === 200) {
        const awsFields = response?.data?.upload_info?.fields;
        const awsUrl = response?.data?.upload_info?.url;
        const viewUrl = response?.data?.view_info;
        // 2) upload the file directly to S3
        const awsFile = {
          uri: file.uri,
          type: file.type || 'image/jpeg',
          name: file.name || `arn_${Date.now()}.jpg`,
        };
        const awsResponse = await AwsService(awsFields, awsFile, awsUrl);
        if (awsResponse.status === 'ok') {
          setUploadedUrl(viewUrl); // keep the readable URL for submission
        } else {
          Toast.show({ type: 'failure', text1: awsResponse.message ?? 'File upload failed' });
          setAttachedFile(null);
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
        setAttachedFile(null);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      Toast.show({ type: 'failure', text1: 'File upload failed' });
      setAttachedFile(null);
    } finally {
      setUploading(false);
    }
  }

  const _validation = () => {
    // AMFI ARN format: "ARN-NNNNNN" (5-7 digits)
    const arnRegex = /^ARN-\d{5,7}$/;
    const trimmed = arn.trim().toUpperCase();
    if (trimmed.length == 0) {
      setArnError('Please enter the ARN number');
      return false;
    } else if (!arnRegex.test(trimmed)) {
      setArnError('ARN number is not valid');
      return false;
    }
    if (!attachedFile) {
      setAttachmentError('Please attach your ARN registration letter');
      return false;
    }
    return true;
  };

  async function _saveArn() {
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    setApiLoading(true);
    const get = false;
    const api = 'kyc/save-arn';
    const token = accessToken;
    const params = {
      arn_number: arn,
      file_url: uploadedUrl.toString(),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params, token);
      if (response.status_code == 200) {
        navigation.navigate('kyc-steps', { current_step: 5 });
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
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.paddingHorizontal16]}>
              <View
                style={[
                  Styles.rowCenter,
                  Styles.spaceBetween,
                  Styles.marginTop16,
                  Styles.marginBottom16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorAmericanSilver,
                    Styles.padding6,
                    Styles.borderRadius40,
                  ]}
                >
                  <Icon
                    name={'question-info'}
                    size={CONSTANTS.Width19}
                    color={COLORS.BLACK}
                    style={[Styles.alignItemsCenter]}
                  />
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Enter ARN details
              </Text>

              <View style={[Styles.paddingTop4, Styles.paddingBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorGraniteGray,
                  ]}
                >
                  This helps verify your ARN details.
                </Text>
              </View>

              <CustomTextInput
                id="arn"
                prefix={null}
                suffix={null}
                label="Enter ARN number"
                value={arn}
                inputRef={arnRef}
                error={arnError}
                placeHolder="ARN-123456"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="default"
                autoCapitalize="characters"
                autoFocus={false}
                onChangeText={(val) => _onChangeArn(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('arn')}
                autoCompleteType="none"
              />

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShowAttachModal(true)}
                style={[Styles.row, Styles.marginTop16]}
              >
                <Image
                  source={Images.attach_arn}
                  resizeMode="contain"
                  style={{ height: scaleHeight(16), width: scaleWidth(16) }}
                />
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.marginLeft8,
                    Styles.colorPrimary,
                  ]}
                >
                  Attach ARN registration letter
                </Text>
              </TouchableOpacity>

              {!!attachmentError && !attachedFile && (
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorLavaRed,
                    Styles.marginTop4,
                  ]}
                >
                  {'* '}
                  {attachmentError}
                </Text>
              )}

              {attachedFile && (
                <View style={[Styles.marginTop12, { alignSelf: 'flex-start' }]}>
                  <Image
                    source={{ uri: attachedFile.uri }}
                    style={{
                      width: scaleWidth(120),
                      height: scaleHeight(120),
                      borderRadius: 8,
                    }}
                    resizeMode="cover"
                  />
                  {/* loader while the file is uploading to S3 */}
                  {uploading && (
                    <View
                      style={{
                        position: 'absolute',
                        width: scaleWidth(120),
                        height: scaleHeight(120),
                        borderRadius: 8,
                        backgroundColor: 'rgba(255,255,255,0.6)',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <ActivityIndicator size="large" color={COLORS.PRIMARY_COLOR} />
                    </View>
                  )}
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={_removeAttachment}
                    hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
                    style={{
                      position: 'absolute',
                      top: -8,
                      right: -8,
                      backgroundColor: COLORS.PURE_WHITE,
                      borderRadius: 12,
                    }}
                  >
                    <Icon name="close-circle" size={CONSTANTS.Width24} color={COLORS.CYNDER} />
                  </TouchableOpacity>
                </View>
              )}

              <View
                style={[
                  Styles.marginTop40,
                  Styles.paddingHorizontal16,
                  Styles.paddingVertical12,
                  Styles.borderRadius16,
                  Styles.borderColorPrimary,
                  Styles.borderWidth2,
                  Styles.row,
                  Styles.alignContentCenter,
                  Styles.alignItemsCenter,
                  Styles.backgroundColorPureWhite,
                ]}
              >
                <Image
                  source={Images.info_circle}
                  style={{ height: scaleHeight(16), width: scaleWidth(16) }}
                  resizeMode="contain"
                />
                <Text
                  style={[
                    Styles.flexShrink,
                    Styles.colorPrimary,
                    Styles.marginLeft8,
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                  ]}
                >
                  You can download your ARN certificate from:{' '}
                  <Text
                    style={{ textDecorationLine: 'underline' }}
                    onPress={() => Linking.openURL('https://amfi.camsonline.com/amfi-online/')}
                  >
                    https://amfi.camsonline.com/amfi-online/
                  </Text>
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={uploading}
              is_regular={true}
              onPress={_handleContinue}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>

      {showAttachModal && (
        <ArnAttachmentModal
          show={showAttachModal}
          onClose={() => setShowAttachModal(false)}
          onSelect={_onAttachmentSelect}
        />
      )}
    </SafeAreaView>
  );
};
export default AddArnDetails;
