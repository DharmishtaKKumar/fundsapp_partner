/* File :add-address.tsx
 * Description :add-address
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
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';
import { CustomTextInput } from '../../Components/TextInputs';
import { CustomDropDown } from '../../Components/Form-Elements';

// define types
type RootStackParamList = Record<string, undefined>;

type AddAddressProps = {
  is_kycComplaint?: boolean;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const COUNTRY = [
  { id: 1, name: 'India' },
  {
    id: 2,
    name: 'Albania',
  },
  {
    id: 3,
    name: 'Baden',
  },
  {
    id: 4,
    name: 'Brazil',
  },
  {
    id: 5,
    name: 'Canada',
  },
  {
    id: 6,
    name: 'Colombia',
  },
  {
    id: 7,
    name: 'Denmark',
  },
  {
    id: 8,
    name: 'France',
  },
  {
    id: 9,
    name: 'Italy',
  },
  {
    id: 10,
    name: 'Japan',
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
const AddAddress: React.FC<AddAddressProps> = (props: AddAddressProps) => {
  // useRef variables
  const addressLineOneRef = useRef<TextInput>(null);
  const addressLineTwoRef = useRef<TextInput>(null);
  const countryRef = useRef<TextInput>(null);
  const pincodeRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKyc, setIsKyc] = useState<string>(props?.route?.params.is_kycComplaint);
  const [addressLineOne, setAddressLineOne] = useState<string>('');
  const [addressLineOneError, setAddressLineOneError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [addressLineTwo, setAddressLineTwo] = useState<string>('');
  const [addressLineTwoError, setAddressLineTwoError] = useState<string>('');
  const [country, setCountry] = useState<number>(null);
  const [countryName, setCountryName] = useState<string>('');
  const [countryError, setCountryError] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [pincodeError, setPincodeError] = useState<string>('');
  const [city, setCity] = useState<number>(null);
  const [cityName, setCityName] = useState<string>('');
  const [cityError, setCityError] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [stateError, setStateError] = useState<string>('');
  const [isNomineeAddressSame, setIsNomineeAddressSame] = useState<boolean>(false);

  useEffect(() => {
    setIsKyc(props.route.params.is_kycComplaint);
  }, [props.route.params.is_kycComplaint]);

  useEffect(() => {
    setAddressLineOneError('');
  }, [addressLineOne]);

  useEffect(() => {
    setAddressLineTwoError('');
  }, [addressLineTwo]);

  useEffect(() => {
    setCountryError('');
  }, [country]);

  useEffect(() => {
    setPincodeError('');
  }, [pincode]);

  useEffect(() => {
    setCityError('');
  }, [city]);

  useEffect(() => {
    setStateError('');
  }, [state]);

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

  //Function to handle the select item from dropdown
  const _handleDropDown = (data: object, type: number) => {
    if (type == 1) {
      setCountry(data.id);
      setCountryName(data.name);
    } else if (type == 2) {
      setCity(data.id);
      setCityName(data.name);
    }
  };

  //Function to handle the validation
  const _validate = () => {
    console.log('country::', country);
    console.log('countryName', countryName.length);

    if (addressLineOne.length == 0) {
      setAddressLineOneError('Please enter your address');
      return false;
    } else if (countryName.length == 0 && country == null) {
      setCountryError('Please select your country');
      return false;
    } else if (pincode.length == 0) {
      setPincodeError('Please enter your pincode');
      return false;
    } else if (cityName.length == 0) {
      setCityError('Please select your city');
      return false;
    } else if (state.length == 0) {
      setStateError('Please enter your state');
      return false;
    }
    return true;
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    console.log('isKyc:', isKyc);
    const is_valid = _validate();
    if (isKyc == true) {
      navigation.navigate('kyc-steps', { current_step: 6 });
    } else {
      if (is_valid == true) {
        setApiLoading(true);
        setTimeout(() => {
          setApiLoading(false);
        }, 300);
      }
    }
  }

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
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
                Add your permanent address
              </Text>
              <View style={[Styles.paddingTop4, Styles.paddingBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {isKyc == true ? 'Address auto fetched from Digilocker' : 'Add address details'}
                </Text>
              </View>
              {isKyc == true ? (
                <View style={[Styles.paddingTop50]}>
                  <Image
                    source={Images.done_success}
                    style={[Styles.height100, Styles.width100, Styles.alignSelfCenter]}
                  />

                  <View
                    style={[
                      Styles.marginTop32,
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.backgroundColorGreyOpacity10,
                      Styles.padding16,
                      Styles.borderRadius12,
                    ]}
                  >
                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight16,
                          Styles.rubikSemibold,
                          Styles.colorCynder,
                        ]}
                      >
                        Address (as per Aadhaar)
                      </Text>

                      <Image source={Images.aadhaar} style={[Styles.heightWidth30]} />
                    </View>

                    <View style={[Styles.paddingTop12]}>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        Flat No. 203, 2nd Floor,
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        SLV Residency, 5th Cross,
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        BTM 2nd Stage,
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        Bangalore, Karnataka – 560076
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.colorCynder,
                      Styles.rubikRegular,
                      Styles.paddingTop12,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Make sure all details are correct before continuing
                  </Text>
                </View>
              ) : (
                <>
                  <CustomTextInput
                    id="address_line_one"
                    prefix={null}
                    suffix={null}
                    label="Address line 1"
                    isMandatory={true}
                    value={addressLineOne}
                    inputRef={addressLineOneRef}
                    error={addressLineOneError}
                    placeHolder="Enter your last name"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="next"
                    maxLength={20}
                    keyboardType="none"
                    autoCapitalize="words"
                    autoFocus={false}
                    onChangeText={(val) => setAddressLineOne(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('addressLineOne')}
                    autoCompleteType="none"
                    onSubmitEditing={() => allocationRef.current?.focus()}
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
                      onSubmitEditing={() => countryRef.current?.focus()}
                    />
                  </View>
                  <View style={[Styles.paddingTop16]}>
                    <CustomDropDown
                      label={'Country'}
                      type={'country'}
                      isMandatory={true}
                      data={COUNTRY}
                      placeHolder={'Select'}
                      selectedId={country}
                      selectedName={countryName}
                      error={countryError}
                      onSelect={(data) => _handleDropDown(data, 1)}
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
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Same as permanent address for correspondence
                    </Text>
                  </View>
                </>
              )}
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default AddAddress;
