/*
 *   File :nominee-details.jsx
 *   Author URI : https://evoqins.com
 *   Description : nominee-details modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import { myEdges } from '../../../Helper/type-models';
import { CustomDatePicker, CustomTextInput } from '../../Components/TextInputs';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ScrollView } from 'react-native';
import { _formatDate } from '../../../Helper/converter';
import { CustomDropDown } from '../../Components/Form-Elements';

const NOMINEE_TITLE = [
  {
    id: 1,
    nominee_step: 1,
    title: 'Add nominee name & allocation',
  },
  {
    id: 2,
    nominee_step: 2,
    title: 'How are you related to the nominee?',
  },
  {
    id: 3,
    nominee_step: 3,
    title: 'Nominee birth date',
  },
  {
    id: 4,
    nominee_step: 4,
    title: 'Add nominee address',
  },
  {
    id: 5,
    nominee_step: 5,
    title: 'What is the nominee mobile number?',
  },
  {
    id: 6,
    nominee_step: 6,
    title: 'What is the nominee email address?',
  },
  {
    id: 7,
    nominee_step: 7,
    title: 'Choose an option to verify the nominees identity',
  },
  {
    id: 8,
    nominee_step: 8,
    title: 'Choose an option to verify the nominees identity',
  },
];

const NOMINEE_RELATION = [
  {
    id: 1,
    name: 'Father',
  },
  {
    id: 2,
    name: 'Mother',
  },
  {
    id: 3,
    name: 'Spouse',
  },
  {
    id: 4,
    name: 'Daughter',
  },
  {
    id: 5,
    name: 'Son',
  },
  {
    id: 6,
    name: 'Brother',
  },
  {
    id: 7,
    name: 'Sister',
  },
  {
    id: 8,
    name: 'Grandfather',
  },
  {
    id: 9,
    name: 'Grandmother',
  },
  {
    id: 10,
    name: 'Grandson',
  },
  {
    id: 11,
    name: 'Granddaughter',
  },
  {
    id: 12,
    name: 'Other',
  },
];

const CITY_NAMES = [
  {
    id: 1,
    name: 'Bangalore',
  },
  {
    id: 2,
    name: 'Palakkad',
  },
  {
    id: 3,
    name: 'Kochi',
  },
  {
    id: 4,
    name: 'Munnar',
  },
  {
    id: 5,
    name: 'Varkala',
  },
  {
    id: 6,
    name: 'Kovalam',
  },
  {
    id: 7,
    name: 'Kozhikode',
  },
  {
    id: 8,
    name: 'TVM',
  },
  {
    id: 9,
    name: 'Wayanad',
  },
  {
    id: 10,
    name: 'Bekal',
  },
  {
    id: 11,
    name: 'Kannur',
  },
  {
    id: 12,
    name: 'Kollam',
  },
];

const NOMINEE_IDENTITY = [
  { id: 1, name: 'Aadhaar' },
  {
    id: 2,
    name: 'PAN number',
  },
  {
    id: 3,
    name: 'Driving License',
  },
];

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'nominee-details'>;

const NomineeDetails: React.FC = () => {
  const navigation = useNavigation<Screen0NavProp>();

  // useRef variables
  const firstNameRef = useRef<TextInput>(null);
  const lastNameRef = useRef<TextInput>(null);
  const allocationRef = useRef<TextInput>(null);
  const addressLineOneRef = useRef<TextInput>(null);
  const addressLineTwoRef = useRef<TextInput>(null);
  const pincodeRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const mobileNumberRef = useRef<TextInput>(null);
  const emailIdRef = useRef<TextInput>(null);
  const nomineeIdProofRef = useRef<TextInput>(null);

  const [nomineeStep, setNomineeStep] = useState<number>(1);
  const [nomineeTitle, setNomineeTitle] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [firstNameError, setFirstNameError] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [lastNameError, setLastNameError] = useState<string>('');
  const [allocation, setAllocation] = useState<string>('');
  const [allocationError, setAllocationError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [relationId, setRelationId] = useState<number>(1);
  const [dob, setDob] = useState<string>('');
  const [dobError, setDobError] = useState<string>('');
  const [maxDate, setMaxDate] = useState<Date>();
  const [isNomineeAddressSame, setIsNomineeAddressSame] = useState<boolean>(false);
  const [addressLineOne, setAddressLineOne] = useState<string>('');
  const [addressLineOneError, setAddressLineOneError] = useState<string>('');
  const [addressLineTwo, setAddressLineTwo] = useState<string>('');
  const [addressLineTwoError, setAddressLineTwoError] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [pincodeError, setPincodeError] = useState<string>('');
  const [city, setCity] = useState<number>(null);
  const [cityName, setCityName] = useState<string>('');
  const [cityError, setCityError] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [stateError, setStateError] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [emailId, setEmailId] = useState<string>('');
  const [emailIdError, setEmailIdError] = useState<string>('');
  const [nomineeIdentityId, setNomineeIdentityId] = useState<number>(null);
  const [nomineeIdProofName, setNomineeIdProofName] = useState<string>('');
  const [nomineeIdProof, setNomineeIdProof] = useState<string>('');
  const [nomineeIdProofError, setNomineeIdProofError] = useState<string>('');

  useEffect(() => {
    const nominee_title = NOMINEE_TITLE?.filter((item) => item?.nominee_step == nomineeStep);
    setNomineeTitle(nominee_title[0]?.title);
    setNomineeStep(nomineeStep);
  }, [nomineeTitle, nomineeStep]);

  useEffect(() => {
    setMaxDate();
  }, []);
  useEffect(() => {
    setFirstNameError('');
  }, [firstName]);

  useEffect(() => {
    setLastNameError('');
  }, [lastName]);

  useEffect(() => {
    setAllocationError('');
  }, [allocation]);

  useEffect(() => {
    setAddressLineOneError('');
  }, [addressLineOne]);

  useEffect(() => {
    setAddressLineTwoError('');
  }, [addressLineTwo]);

  useEffect(() => {
    setPincodeError('');
  }, [pincode]);

  useEffect(() => {
    setCityError('');
  }, [city]);

  useEffect(() => {
    setStateError('');
  }, [state]);

  useEffect(() => {
    setMobileNumberError('');
  }, [mobileNumber]);

  useEffect(() => {
    setEmailIdError('');
  }, [emailId]);

  useEffect(() => {
    setNomineeIdProofError('');
  }, [nomineeIdProof]);

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  //Function to select the items
  const _handleSelectId = (item: object, type: number) => {
    if (type == 1) {
      setRelationId(item.id);
    } else if (type == 2) {
      setNomineeIdentityId(item.id);
      setNomineeIdProofName(item.name);
    }
  };

  const _handleDropDown = (data: object, type: number) => {
    if (type == 1) {
      setCity(data.id);
      setCityName(data.name);
    }
  };

  //Function to handle the back button
  const _goBack = () => {
    if (nomineeStep > 1) {
      setNomineeStep(nomineeStep - 1);
    } else {
      navigation.goBack(); // optional: close modal when step = 1
    }
  };

  //Function to handle the validation
  const _validation = () => {
    const phone_regex = /^[6-9]\d{9}$/gi;
    if (nomineeStep == 1) {
      if (firstName.length == 0) {
        setFirstNameError('Please enter your name');
        return false;
      } else if (lastName.length == 0) {
        setLastNameError('Please enter your last name');
        return false;
      } else if (allocation.length == 0) {
        setAllocationError('Please enter the allocation');
        return false;
      }
    } else if (nomineeStep == 3) {
      if (dob.length == 0) {
        setDobError('Please enter your date of birth');
        return false;
      }
    } else if (nomineeStep == 4) {
      if (addressLineOne.length == 0) {
        setAddressLineOneError('Please enter your address');
        return false;
      } else if (pincode.length == 0) {
        setPincodeError('Please enter your pincode');
        return false;
      } else if (cityName.length == 0) {
        setCityError('Please select your city');
        return false;
      } else if (state.length == 0) {
        setStateError('Please enter your state name');
        return false;
      }
    } else if (nomineeStep == 5) {
      if (mobileNumber.length == 0) {
        setMobileNumberError('Please enter your number');
        return false;
      } else if (mobileNumber.length != 10) {
        setMobileNumberError('Mobile number should have 10 digits');
        return false;
      } else if (phone_regex.test(mobileNumber) == false) {
        setMobileNumberError('Please enter valid number');
        mobileNumberRef.current?.focus();
        return false;
      }
    } else if (nomineeStep == 6) {
      if (emailId.length == 0) {
        setEmailIdError('Please enter your email id');
        return false;
      }
    } else if (nomineeStep == 7) {
      if (nomineeIdProof.length == 0) {
        setNomineeIdProofError('Please enter your Id number');
        return false;
      }
    }
    return true;
  };

  //Function to handle the next button
  const _handleNext = () => {
    const is_valid = _validation();
    console.log('nomineeIdProof:', nomineeIdProof);

    if (nomineeIdProof != '' && nomineeStep == 7) {
      navigation.navigate('add-nominee', {
        nominee_id_number: nomineeIdProof,
        manage_nominee: false,
      });
    } else if (nomineeStep < 7) {
      if (is_valid == true) {
        setNomineeStep(nomineeStep + 1);
      }
    }
  };

  return (
    <View
      style={[Styles.flexGrowOne, Styles.backgroundColorWhiteOpacity10, Styles.justifyFlexEnd]}
      edges={myEdges}
    >
      <BlurView
        style={[Styles.positionAbsolute]}
        blurType="light"
        blurAmount={1}
        reducedTransparencyFallbackColor="white"
      />
      <View style={[{ maxHeight: '65%' }, Styles.backgroundColorWhiteOpacity10]}>
        <View
          style={[
            Styles.borderWidth1,
            Styles.borderColorWhite,
            Styles.borderRadius32,
            Styles.backgroundColorPureWhite,
          ]}
        >
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            style={[Styles.marginTop16]}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.padding16]}>
              <View
                style={[
                  Styles.alignSelfCenter,
                  Styles.height1,
                  Styles.backgroundColorPureWhite,
                  Styles.Width72,
                  Styles.marginBottom8,
                ]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                Nominee details
              </Text>

              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                ]}
              >
                Step {nomineeStep} of 7
              </Text>
              <View style={[Styles.paddingTop12, Styles.paddingBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  {nomineeTitle}
                </Text>
              </View>

              {nomineeStep == 1 ? (
                <>
                  <CustomTextInput
                    id="first_name"
                    prefix={null}
                    suffix={null}
                    label="First name"
                    value={firstName}
                    inputRef={firstNameRef}
                    error={firstNameError}
                    placeHolder="Enter your name"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="next"
                    maxLength={20}
                    keyboardType="none"
                    autoCapitalize="words"
                    info={'Maximum character limit is 20'}
                    autoFocus={false}
                    onChangeText={(val) => setFirstName(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('firstName')}
                    autoCompleteType="none"
                    onSubmitEditing={() => lastNameRef.current?.focus()}
                  />

                  <View style={[Styles.paddingTop16]}>
                    <CustomTextInput
                      id="last_name"
                      prefix={null}
                      suffix={null}
                      label="Last name"
                      value={lastName}
                      inputRef={lastNameRef}
                      error={lastNameError}
                      placeHolder="Enter your last name"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="next"
                      maxLength={20}
                      keyboardType="none"
                      autoCapitalize="words"
                      info={'Maximum character limit is 20'}
                      autoFocus={false}
                      onChangeText={(val) => setLastName(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('lastName')}
                      autoCompleteType="none"
                      onSubmitEditing={() => allocationRef.current?.focus()}
                    />
                  </View>
                  <View style={[Styles.paddingTop16]}>
                    <CustomTextInput
                      id="allocation"
                      prefix={null}
                      suffix={'%'}
                      label="Allocation &"
                      value={allocation}
                      inputRef={allocationRef}
                      error={allocationError}
                      placeHolder="Enter allocation"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="done"
                      maxLength={3}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      info={'Add allocation up to 100%'}
                      autoFocus={false}
                      onChangeText={(val) => setAllocation(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('allocation')}
                      autoCompleteType="none"
                      onSubmitEditing={() => allocationRef.current?.focus()}
                    />
                  </View>
                </>
              ) : nomineeStep == 2 ? (
                <View style={[Styles.row, Styles.flexWrap, Styles.marginBottomMinus14]}>
                  {NOMINEE_RELATION.map((item, index) => {
                    return (
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        key={index}
                        style={[
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical8,
                          Styles.borderWidth1,
                          Styles.borderRadius32,
                          Styles.marginBottom8,
                          Styles.marginRight8,
                          relationId == item.id
                            ? [
                                Styles.borderColorPrimary,
                                Styles.backgroundColorLightLavendar_OPACITY30,
                              ]
                            : [Styles.borderColorWhite, Styles.backgroundColorPureWhite],
                        ]}
                        onPress={() => _handleSelectId(item, 1)}
                      >
                        <Text
                          style={[
                            Styles.rubikRegular,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorCynder,
                            Styles.textAlignCenter,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ) : nomineeStep == 3 ? (
                <>
                  <CustomDatePicker
                    label="Date of birth"
                    isMandatory={true}
                    error={dobError}
                    value={dob}
                    maxDate={maxDate}
                    onConfirm={(val) => setDob(val)}
                  />

                  <View style={[Styles.rowCenter, Styles.paddingTop16]}>
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[Styles.rowCenter]}
                      onPress={() => setIsNomineeAddressSame(!isNomineeAddressSame)}
                    >
                      <Icon
                        name={isNomineeAddressSame ? 'selected-square-2' : 'unselect-square'}
                        size={CONSTANTS.Width16}
                        color={isNomineeAddressSame ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                        style={[Styles.marginRight4]}
                      />
                    </TouchableOpacity>

                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Nominee has same address as yours
                    </Text>
                  </View>
                </>
              ) : nomineeStep == 4 ? (
                <>
                  <CustomTextInput
                    id="address_line1"
                    prefix={null}
                    suffix={null}
                    label="Address line 1"
                    value={addressLineOne}
                    isMandatory={true}
                    inputRef={addressLineOneRef}
                    error={addressLineOneError}
                    placeHolder="Enter your address"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="next"
                    maxLength={50}
                    keyboardType="none"
                    autoCapitalize="words"
                    autoFocus={false}
                    onChangeText={(val) => setAddressLineOne(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('addressLineOne')}
                    autoCompleteType="none"
                    onSubmitEditing={() => addressLineTwoRef.current?.focus()}
                  />
                  <View style={[Styles.paddingTop16]}>
                    <CustomTextInput
                      id="address_line2"
                      prefix={null}
                      suffix={null}
                      label="Address line 2 (optional)"
                      value={addressLineTwo}
                      isMandatory={false}
                      inputRef={addressLineTwoRef}
                      error={addressLineTwoError}
                      placeHolder="Enter your address"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="next"
                      maxLength={50}
                      keyboardType="none"
                      autoCapitalize="words"
                      autoFocus={false}
                      onChangeText={(val) => setAddressLineTwo(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('addressLineTwo')}
                      autoCompleteType="none"
                      onSubmitEditing={() => addressLineTwoRef.current?.focus()}
                    />
                  </View>

                  <View style={[Styles.paddingTop16]}>
                    <CustomTextInput
                      id="pincode"
                      prefix={null}
                      suffix={null}
                      label="Pincode"
                      value={pincode}
                      isMandatory={true}
                      inputRef={pincodeRef}
                      error={pincodeError}
                      placeHolder="Enter your pincode"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="next"
                      maxLength={7}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onChangeText={(val) => setPincode(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('pincode')}
                      autoCompleteType="none"
                      onSubmitEditing={() => cityRef.current?.focus()}
                    />
                  </View>
                  <View style={[Styles.paddingTop16]}>
                    <CustomDropDown
                      label={'City'}
                      type={'city'}
                      isMandatory={true}
                      data={CITY_NAMES}
                      placeHolder={'Select'}
                      selectedId={city}
                      selectedName={cityName}
                      error={cityError}
                      onSelect={(data) => _handleDropDown(data, 1)}
                    />
                  </View>

                  <View style={[Styles.paddingTop16]}>
                    <CustomTextInput
                      id="state"
                      prefix={null}
                      suffix={null}
                      label="State"
                      value={state}
                      isMandatory={true}
                      inputRef={stateRef}
                      error={stateError}
                      placeHolder="Enter your state name"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="done"
                      maxLength={7}
                      keyboardType="none"
                      autoCapitalize="words"
                      autoFocus={false}
                      onChangeText={(val) => setState(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('state')}
                      autoCompleteType="none"
                      onSubmitEditing={() => stateRef.current?.focus()}
                    />
                  </View>

                  <View style={[Styles.rowCenter, Styles.paddingTop16]}>
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[Styles.rowCenter]}
                      onPress={() => setIsNomineeAddressSame(!isNomineeAddressSame)}
                    >
                      <Icon
                        name={isNomineeAddressSame ? 'selected-square-2' : 'unselect-square'}
                        size={CONSTANTS.Width16}
                        color={isNomineeAddressSame ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                        style={[Styles.marginRight4]}
                      />
                    </TouchableOpacity>

                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Nominee has same address as yours
                    </Text>
                  </View>
                </>
              ) : nomineeStep == 5 ? (
                <>
                  <CustomTextInput
                    id="mobile_number"
                    prefix={null}
                    suffix={null}
                    label="Enter mobile number"
                    value={mobileNumber}
                    isMandatory={true}
                    inputRef={mobileNumberRef}
                    error={mobileNumberError}
                    placeHolder="Enter your number"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    maxLength={10}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setMobileNumber(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('mobileNumber')}
                    autoCompleteType="none"
                    onSubmitEditing={() => mobileNumberRef.current?.focus()}
                  />
                </>
              ) : nomineeStep == 6 ? (
                <>
                  <CustomTextInput
                    id="email_id"
                    prefix={null}
                    suffix={null}
                    label="Enter email address"
                    value={emailId}
                    isMandatory={true}
                    inputRef={emailIdRef}
                    error={emailIdError}
                    placeHolder="Enter email address"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    maxLength={50}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setEmailId(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('emailId')}
                    autoCompleteType="none"
                    onSubmitEditing={() => emailIdRef.current?.focus()}
                  />
                </>
              ) : (
                <>
                  <View style={[Styles.row, Styles.flexWrap, Styles.paddingBottom16]}>
                    {NOMINEE_IDENTITY.map((item, index) => {
                      return (
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          key={index}
                          style={[
                            Styles.paddingHorizontal16,
                            Styles.paddingVertical8,
                            Styles.borderWidth1,
                            Styles.borderRadius32,
                            Styles.marginBottom8,
                            Styles.marginRight6,
                            nomineeIdentityId == item.id
                              ? [
                                  Styles.borderColorPrimary,
                                  Styles.backgroundColorLightLavendar_OPACITY30,
                                ]
                              : [Styles.borderColorGainsboro, Styles.backgroundColorGreyOpacity10],
                          ]}
                          onPress={() => _handleSelectId(item, 2)}
                        >
                          <Text
                            style={[
                              Styles.rubikRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorCynder,
                              Styles.textAlignCenter,
                            ]}
                          >
                            {item.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  {nomineeIdentityId != null && (
                    <CustomTextInput
                      id="nomineeIdProof"
                      prefix={null}
                      suffix={null}
                      label={`Enter nominees ${nomineeIdProofName}`}
                      value={nomineeIdProof}
                      isMandatory={true}
                      inputRef={nomineeIdProofRef}
                      error={nomineeIdProofError}
                      placeHolder={`Enter ${nomineeIdProofName}`}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="done"
                      maxLength={50}
                      keyboardType="none"
                      autoCapitalize="none"
                      autoFocus={false}
                      onChangeText={(val) => setNomineeIdProof(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('nomineeIdProof')}
                      autoCompleteType="none"
                      onSubmitEditing={() => nomineeIdProofRef.current?.focus()}
                    />
                  )}
                </>
              )}
              <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop24]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={() => _goBack()}>
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.center,
                    nomineeStep == 7 && nomineeIdentityId == null
                      ? Styles.backgroundColorWildBlueYonder
                      : Styles.backgroundColorsDarkPrimary,
                    Styles.paddingVertical8,
                    Styles.borderRadius24,
                    Styles.rowCenter,
                    Styles.paddingHorizontal24,
                  ]}
                  disabled={nomineeStep == 7 && nomineeIdentityId == null}
                  onPress={() => _handleNext()}
                >
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorPureWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Next
                  </Text>

                  <Icon
                    name={'arrow-left'}
                    size={CONSTANTS.Width16}
                    color={COLORS.PURE_WHITE}
                    style={[Styles.marginLeft4, Styles.transForm180]}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default NomineeDetails;
