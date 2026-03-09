/* File : raise-ticket.tsx
 * Description : raise ticket
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../../Components/Buttons';
import { TouchableOpacity } from 'react-native';
import Icon from '../../../Assets/icon';
import { CustomTextInput } from '../../Components/TextInputs';
import { FileSelector } from '../../Components/Form-Elements';

export default function RaiseTicket(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const scrollRef = useRef<ScrollView>(null);

  const mobileNumberRef = useRef<TextInput>(null);
  const emailIdRef = useRef<TextInput>(null);
  const subjectRef = useRef<TextInput>(null);
  const descriptionRef = useRef<TextInput>(null);

  const [focusId, setFocusId] = useState<string>('');

  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [emailId, setEmailId] = useState<string>('');
  const [emailIdError, setEmailIdError] = useState<string>('');

  const [subject, setSubject] = useState<string>('');
  const [subjectError, setSubjectError] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [descriptionError, setDescriptionError] = useState<string>('');
  const [attachProof, setAttachProof] = useState('');
  const [attachProofError, setAttachProofError] = useState('');

  useEffect(() => {
    setMobileNumberError('');
  }, [mobileNumber]);

  useEffect(() => {
    setEmailIdError('');
  }, [emailId]);

  useEffect(() => {
    setSubjectError('');
  }, [subject]);

  useEffect(() => {
    setDescriptionError('');
  }, [descriptionError]);

  useEffect(() => {
    setAttachProofError('');
  }, [attachProof]);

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

  const _handleValidation = () => {
    const phone_regex = /^[6-9]\d{9}$/gi;
    if (mobileNumber.length == 0) {
      setMobileNumberError('Please enter the number');
      mobileNumberRef.current?.focus();
      return false;
    } else if (phone_regex.test(mobileNumber) == false) {
      setMobileNumberError('Please enter valid number');
      mobileNumberRef.current?.focus();
      return false;
    } else if (emailId.length == 0) {
      setEmailIdError('Please enter the email');
      emailIdRef.current?.focus();
      return false;
    } else if (subject.length == 0) {
      setSubjectError('Please enter the subject');
      subjectRef.current?.focus();
      return false;
    } else if (description.length == 0) {
      setDescriptionError('Please enter the description');
      descriptionRef.current?.focus();
      return false;
    } else if (attachProof.length == 0) {
      setAttachProofError('Please enter the description');
      return false;
    }
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    const is_valid = _handleValidation();
    if (is_valid == true) {
      navigation.navigate('raise-ticket-success');
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            ref={scrollRef}
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikSemibold,
                  Styles.colorCynder,
                ]}
              >
                Get in touch with us
              </Text>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="mobileNumber"
                  prefix={null}
                  suffix={null}
                  label={'Mobile number'}
                  value={mobileNumber}
                  isMandatory={true}
                  inputRef={mobileNumberRef}
                  error={mobileNumberError}
                  placeHolder={`Enter mobile number`}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={10}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setMobileNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('mobileNumber')}
                  autoCompleteType="none"
                  onSubmitEditing={() => emailIdRef.current?.focus()}
                />
              </View>

              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="emailId"
                  prefix={null}
                  suffix={null}
                  label={'Email address'}
                  value={emailId}
                  isMandatory={true}
                  inputRef={emailIdRef}
                  error={emailIdError}
                  placeHolder={`Enter mail id`}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={50}
                  keyboardType="none"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setEmailId(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('mobileNumber')}
                  autoCompleteType="none"
                  onSubmitEditing={() => subjectRef.current?.focus()}
                />
              </View>

              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="subject"
                  prefix={null}
                  suffix={null}
                  label={'Subject'}
                  value={subject}
                  isMandatory={true}
                  inputRef={subjectRef}
                  error={subjectError}
                  placeHolder={`Write subject for the ticket`}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={50}
                  keyboardType="none"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setSubject(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('subject')}
                  autoCompleteType="none"
                  onSubmitEditing={() => descriptionRef.current?.focus()}
                />
              </View>

              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="description"
                  prefix={null}
                  suffix={null}
                  type={1}
                  label={'Description'}
                  value={description}
                  isMandatory={true}
                  multiline={true}
                  inputRef={descriptionRef}
                  error={descriptionError}
                  placeHolder={`Write description for the ticket`}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={100}
                  keyboardType="none"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setDescription(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('description')}
                  autoCompleteType="none"
                  onSubmitEditing={() => descriptionRef.current?.focus()}
                />
              </View>

              <FileSelector
                title={'Attach your PAN'}
                type={1}
                fileName={attachProof}
                error={attachProofError}
                docType={'image'}
                onRemoveDoc={() => setAttachProof('')}
                onSelect={(uri) => setAttachProof(uri)}
              />

              <View
                style={[
                  Styles.marginTop24,
                  Styles.rowCenter,
                  Styles.padding8,
                  Styles.borderRadius8,
                  Styles.backgroundColorLavendarLightish,
                ]}
              >
                <Icon
                  name={'timer-icon'}
                  size={CONSTANTS.Width16}
                  color={COLORS.BLACK}
                  style={[Styles.marginRight6]}
                />

                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Our team will respond within{' '}
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorCynder,
                    ]}
                  >
                    24-48 business hours.
                  </Text>
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.padding16]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Submit'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default RaiseTicket;
