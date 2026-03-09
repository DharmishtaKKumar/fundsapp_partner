/*
 *   File :edit-nominee.jsx
 *   Author URI : https://evoqins.com
 *   Description : edit-nominee
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, ImageBackground } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

import { myEdges } from '../../../Helper/type-models';
import { CustomDatePicker, CustomTextInput } from '../../Components/TextInputs';
import Icon from '../../../Assets/icon';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ScrollView } from 'react-native';
import { _formatDate } from '../../../Helper/converter';
import { CustomDropDown } from '../../Components/Form-Elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../../Components/Buttons';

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

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'nominee-details'>;

const EditNominee: React.FC = () => {
  const route = useRoute();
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

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [nomineeDetails, setNomineeDetails] = useState<any>(route.params.nominee_detail);
  const [firstName, setFirstName] = useState<string>(
    nomineeDetails.name ? nomineeDetails.name : '',
  );
  const [firstNameError, setFirstNameError] = useState<string>('');
  const [lastName, setLastName] = useState<string>(
    nomineeDetails.last_name ? nomineeDetails.last_name : '',
  );
  const [lastNameError, setLastNameError] = useState<string>('');
  const [allocation, setAllocation] = useState<string>(
    nomineeDetails.allocation ? nomineeDetails.allocation : '',
  );
  const [allocationError, setAllocationError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [dob, setDob] = useState<string>(
    nomineeDetails.date_of_birth ? nomineeDetails.date_of_birth : '',
  );
  const [dobError, setDobError] = useState<string>('');
  const [relationId, setRelationId] = useState<number>(
    nomineeDetails.city_id ? nomineeDetails.city_id : null,
  );
  const [relationName, setRelationName] = useState<string>(
    nomineeDetails.relation_name ? nomineeDetails.relation_name : '',
  );
  const [relationIdError, setRelationIdError] = useState<string>('');
  const [maxDate, setMaxDate] = useState<Date>();
  const [isNomineeAddressSame, setIsNomineeAddressSame] = useState<boolean>(false);
  const [addressLineOne, setAddressLineOne] = useState<string>(
    nomineeDetails.address_line_1 ? nomineeDetails.address_line_1 : '',
  );
  const [addressLineOneError, setAddressLineOneError] = useState<string>('');
  const [addressLineTwo, setAddressLineTwo] = useState<string>(
    nomineeDetails.address_line_2 ? nomineeDetails.address_line_2 : '',
  );
  const [addressLineTwoError, setAddressLineTwoError] = useState<string>('');
  const [pincode, setPincode] = useState<string>(
    nomineeDetails.pincode ? nomineeDetails.pincode : '',
  );
  const [pincodeError, setPincodeError] = useState<string>('');
  const [city, setCity] = useState<number>(nomineeDetails.city_id ? nomineeDetails.city_id : null);
  const [cityName, setCityName] = useState<string>(
    nomineeDetails.city_name ? nomineeDetails.city_name : '',
  );
  const [cityError, setCityError] = useState<string>('');
  const [state, setState] = useState<string>(nomineeDetails.state ? nomineeDetails.state : '');
  const [stateError, setStateError] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>(
    nomineeDetails.mobile_number ? nomineeDetails.mobile_number : '',
  );
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [emailId, setEmailId] = useState<string>(
    nomineeDetails.email_id ? nomineeDetails.email_id : '',
  );
  const [emailIdError, setEmailIdError] = useState<string>('');
  const [nomineeIdentityId, setNomineeIdentityId] = useState<number>(
    nomineeDetails.document_id ? nomineeDetails.document_id : null,
  );
  const [nomineeIdProofName, setNomineeIdProofName] = useState<string>(
    nomineeDetails.document_name ? nomineeDetails.document_name : '',
  );

  const [nomineeIdentityIdError, setNomineeIdentityIdError] = useState<string>('');
  const [nomineeIdProof, setNomineeIdProof] = useState<string>(
    nomineeDetails.document_number ? nomineeDetails.document_number : '',
  );
  const [nomineeIdProofError, setNomineeIdProofError] = useState<string>('');

  useEffect(() => {
    setNomineeDetails(route.params.nominee_detail);
  }, [route.params.nominee_detail]);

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
    setRelationIdError('');
  }, [relationId]);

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

  useEffect(() => {
    setNomineeIdentityIdError('');
  }, [nomineeIdentityId]);

  useEffect(() => {
    const today = new Date();
    setMaxDate(today); // restrict selection up to today
  }, []);
  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // get 18 year ago date
  function _maxDate(years: number) {
    const today = new Date();

    // remove years if needed (for age limits like DOB)
    const y = today.getUTCFullYear() - years;
    const m = today.getUTCMonth();
    const d = today.getUTCDate();

    // ✅ Disable from tomorrow — so max = end of today
    const maxDate = new Date(Date.UTC(y, m, d, 23, 59, 59));

    setMaxDate(maxDate);
  }

  const _handleDropDown = (data: object, type: number) => {
    if (type == 1) {
      setRelationId(data.id);
      setRelationName(data.name);
    } else if (type == 2) {
      setCity(data.id);
      setCityName(data.name);
    } else if (type == 3) {
      setNomineeIdentityId(data.id);
      setNomineeIdProofName(data.name);
      setNomineeIdProof('');
    }
  };

  //Function to handle the back button
  const _goBack = () => {
    navigation.goBack(); // optional: close modal when step = 1
  };

  //Function to handle the validation
  const _validation = () => {
    if (firstName.length == 0) {
      setFirstNameError('Please enter your name');
      return false;
    } else if (lastName.length == 0) {
      setLastNameError('Please enter your last name');
      return false;
    } else if (allocation.length == 0) {
      setAllocationError('Please enter the allocation');
      return false;
    } else if (dob.length == 0) {
      setDobError('Please enter your date of birth');
      return false;
    } else if (mobileNumber.length == 0) {
      setMobileNumberError('Please enter your number');
      return false;
    } else if (emailId.length == 6) {
      setEmailIdError('Please enter your email id');
      return false;
    } else if (relationId == null || relationName.length == 0) {
      setRelationIdError('Please select relation');
      return false;
    } else if (isNomineeAddressSame) {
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
    } else if (nomineeIdProofName.length == 0) {
      setNomineeIdentityIdError('Please select your Id');
      return false;
    } else if (nomineeIdProof.length == 0) {
      setNomineeIdProofError('Please enter your Id number');
      return false;
    }
    return true;
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    const is_valid = _validation();
    if (is_valid == true) {
      setApiLoading(true);
      setTimeout(() => {
        setApiLoading(false);
        navigation.popToTop();
      }, 300);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <View
          style={[
            Styles.backgroundColorPureWhite,
            Styles.paddingVertical16,
            Styles.paddingHorizontal16,
          ]}
        >
          <View style={[Styles.justifyFlexStart, Styles.rowCenter]}>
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
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              Add nominee
            </Text>
          </View>
          <View style={[Styles.paddingTop4]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              Verify the entered details before submitting.
            </Text>
          </View>
        </View>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16, Styles.marginBottom100]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.marginVertical16]}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Nominee details
              </Text>
            </View>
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
              isMandatory={true}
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

            <View style={[Styles.paddingVertical16]}>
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
                isMandatory={true}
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
            <CustomDatePicker
              label="Date of birth"
              isMandatory={true}
              error={dobError}
              value={dob}
              maxDate={maxDate}
              onConfirm={(val) => setDob(val)}
            />

            <View style={[Styles.paddingVertical16]}>
              <CustomTextInput
                id="allocation"
                prefix={null}
                suffix={'%'}
                label="Allocation"
                value={allocation}
                isMandatory={true}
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

            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              Contact details
            </Text>
            <View style={[Styles.paddingVertical16]}>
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
                maxLength={50}
                keyboardType="number-pad"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setMobileNumber(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('mobileNumber')}
                autoCompleteType="none"
                onSubmitEditing={() => mobileNumberRef.current?.focus()}
              />
            </View>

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

            <View style={[Styles.paddingTop16]}>
              <CustomDropDown
                label={'Relationship'}
                type={'relationship'}
                isMandatory={true}
                data={NOMINEE_RELATION}
                placeHolder={'Select'}
                selectedId={relationId}
                selectedName={relationName}
                error={relationIdError}
                onSelect={(data) => _handleDropDown(data, 1)}
              />
            </View>

            <>
              <View
                style={[
                  Styles.rowCenter,
                  Styles.paddingTop16,
                  isNomineeAddressSame && Styles.marginBottom16,
                ]}
              >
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
            {!isNomineeAddressSame && (
              <View style={[Styles.paddingTop16]}>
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
                    onSelect={(data) => _handleDropDown(data, 2)}
                  />
                </View>

                <View style={[Styles.paddingVertical16]}>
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
              </View>
            )}

            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              ID details
            </Text>

            <View style={[Styles.paddingVertical16]}>
              <CustomDropDown
                label={'ID type'}
                type={'id'}
                isMandatory={true}
                data={NOMINEE_IDENTITY}
                placeHolder={'Select'}
                selectedId={nomineeIdentityId}
                selectedName={nomineeIdProofName}
                error={nomineeIdentityIdError}
                onSelect={(data) => _handleDropDown(data, 3)}
              />
            </View>

            {(nomineeIdentityId != null || nomineeDetails.document_number != '') && (
              <View style={[Styles.paddingBottom24]}>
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
              </View>
            )}
          </ScrollView>
        </ImageBackground>
      </View>
      <View style={[Styles.paddingHorizontal16, Styles.paddingBottom24]}>
        <PrimaryButton
          loading={apiLoading}
          type={2}
          disabled={false}
          onPress={() => _handlePrimaryButton()}
          label={'Continue'}
        />
      </View>
    </SafeAreaView>
  );
};

export default EditNominee;
