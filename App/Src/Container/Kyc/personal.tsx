/* File :personal-info.tsx
 * Description : personal-info step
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
  // Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { CustomTextInput } from '../../Components/TextInputs';
import { _formatDate } from '../../../Helper/converter';
import { FileSelector } from '../../Components/Form-Elements';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

type PersonalProps = {
  is_kycComplaint?: boolean;
};

const MARTIAL_STATUS = [
  {
    id: 1,
    name: 'Single',
  },
  {
    id: 2,
    name: 'Married',
  },
];

const YESorNO = [
  {
    id: 1,
    name: 'Yes',
  },
  {
    id: 2,
    name: 'No',
  },
];

const ANNUAL_INCOME = [
  {
    id: 1,
    name: 'Below ₹1L',
  },
  {
    id: 2,
    name: '₹1L - 5L',
  },
  {
    id: 3,
    name: '₹5L - 10L',
  },
  {
    id: 4,
    name: '₹10L - 25L',
  },
  {
    id: 5,
    name: 'Above ₹10L',
  },
];

const PersonalInfo: React.FC = (props: PersonalProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const citizenShipRef = useRef<TextInput>(null);
  const occupationRef = useRef<TextInput>(null);

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKyc, setIsKyc] = useState<string>(props.route.params.is_kycComplaint);
  const [martialStatusId, setMartialStatusId] = useState<number>(1);
  const [citizenShip, setCitizenShip] = useState<string>('');
  const [citizenShipError, setCitizenShipError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [taxPaying, setTaxPaying] = useState<number>(2);
  const [politicallyExposed, setPoliticallyExposed] = useState<number>(2);
  const [occupation, setOccupation] = useState<string>('');
  const [occupationError, setOccupationError] = useState<string>('');
  const [annualIncome, setAnnualIncome] = useState<number>(2);
  const [panImage, setPanImage] = useState('');
  const [panImageError, setPanImageError] = useState('');
  const [phoneImage, setPhotoImage] = useState('');
  const [photoImageError, setPhotoImageError] = useState('');
  const [signatureImage, setSignatureImage] = useState('');
  const [signatureImageError, setSignatureImageError] = useState('');

  useEffect(() => {
    setIsKyc(props.route.params.is_kycComplaint);
  }, [props.route.params.is_kycComplaint]);

  useEffect(() => {
    setCitizenShipError('');
  }, [citizenShip]);

  useEffect(() => {
    setOccupationError('');
  }, [occupation]);

  useEffect(() => {
    setPanImageError('');
  }, [panImage]);

  useEffect(() => {
    setPhotoImageError('');
  }, [phoneImage]);

  useEffect(() => {
    setSignatureImageError('');
  }, [signatureImage]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the select option
  const _handleSelect = (id: number, type: number) => {
    if (type == 1) {
      setMartialStatusId(id);
    } else if (type == 2) {
      setTaxPaying(id);
    } else if (type == 3) {
      setPoliticallyExposed(id);
    } else if (type == 4) {
      setAnnualIncome(4);
    }
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  //Function to validate
  const _validation = () => {
    if (citizenShip.length == 0) {
      setCitizenShipError('Please enter your citizenship');
      return false;
    } else if (occupation.length == 0) {
      setOccupationError('Please enter your occupation');
      return false;
    }
    // else if (panImage.length == 0) {
    //   setPanImageError('Please provide pan image');
    //   Keyboard.dismiss();
    //   return false;
    // } else if (phoneImage.length == 0) {
    //   setPhotoImageError('Please provide image');
    //   return false;
    // } else if (signatureImage.length == 0) {
    //   setSignatureImageError('Please provide image');
    //   return false;
    // }
    return true;
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    const is_valid = _validation();
    if (is_valid == true) {
      setApiLoading(true);
      setTimeout(() => {
        setApiLoading(false);
        navigation.navigate('kyc-steps', { current_step: 3 });
      }, 300);
    }
  }

  // handle file select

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
                Add your personal details
              </Text>

              <View style={[Styles.paddingTop4]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Occupation, Income range & more
                </Text>
              </View>

              <View style={[Styles.paddingTop16, Styles.paddingBottom24]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  What is your marital status?
                </Text>

                <View style={[Styles.row, Styles.paddingTop8]}>
                  {MARTIAL_STATUS.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.borderWidth1,
                          Styles.marginRight8,
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical8,
                          Styles.borderRadius32,
                          item.id == martialStatusId
                            ? [
                                Styles.borderColorPrimary,
                                Styles.backgroundColorPrimaryColorOpacity90,
                              ]
                            : [Styles.borderColorWhite, Styles.backgroundColorGreyOpacity10],
                        ]}
                        onPress={() => _handleSelect(item.id, 1)}
                      >
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.colorCynder,
                            Styles.rubikRegular,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                Nationality & tax
              </Text>

              <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                <CustomTextInput
                  id="citizenship"
                  prefix={null}
                  suffix={null}
                  label="Citizenship"
                  value={citizenShip}
                  inputRef={citizenShipRef}
                  isMandatory={true}
                  error={citizenShipError}
                  placeHolder="Enter your country"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={20}
                  keyboardType="none"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setCitizenShip(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('citizenShip')}
                  autoCompleteType="none"
                  onSubmitEditing={() => occupationRef.current?.focus()}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                Are you a tax-paying resident in any other country?
              </Text>

              <View style={[Styles.row, Styles.paddingTop8, Styles.marginBottom16]}>
                {YESorNO.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.borderWidth1,
                        Styles.marginRight8,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical8,
                        Styles.borderRadius32,
                        item.id == taxPaying
                          ? [Styles.borderColorPrimary, Styles.backgroundColorPrimaryColorOpacity90]
                          : [Styles.borderColorWhite, Styles.backgroundColorGreyOpacity10],
                      ]}
                      onPress={() => _handleSelect(item.id, 2)}
                    >
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                Are you a politically exposed person?
              </Text>

              <View style={[Styles.row, Styles.paddingTop8, Styles.marginBottom16]}>
                {YESorNO.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.borderWidth1,
                        Styles.marginRight8,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical8,
                        Styles.borderRadius32,
                        item.id == politicallyExposed
                          ? [Styles.borderColorPrimary, Styles.backgroundColorPrimaryColorOpacity90]
                          : [Styles.borderColorWhite, Styles.backgroundColorGreyOpacity10],
                      ]}
                      onPress={() => _handleSelect(item.id, 3)}
                    >
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Occupation details
              </Text>

              <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                <CustomTextInput
                  id="occupation"
                  prefix={null}
                  suffix={null}
                  label="What is your occupation?"
                  value={occupation}
                  inputRef={occupationRef}
                  isMandatory={true}
                  error={occupationError}
                  placeHolder="Enter your occupation"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={20}
                  keyboardType="none"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setOccupation(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('occupation')}
                  autoCompleteType="none"
                  onSubmitEditing={() => occupationRef.current?.focus()}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                What is your annual income? *
              </Text>

              <View style={[Styles.row, Styles.flexWrap, Styles.paddingTop8]}>
                {ANNUAL_INCOME.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.borderWidth1,
                        Styles.marginRight8,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical8,
                        Styles.marginBottom8,
                        Styles.borderRadius32,
                        item.id == annualIncome
                          ? [Styles.borderColorPrimary, Styles.backgroundColorPrimaryColorOpacity90]
                          : [Styles.borderColorWhite, Styles.backgroundColorPureWhite],
                      ]}
                      onPress={() => _handleSelect(item.id, 4)}
                    >
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {isKyc == true && (
                <View style={[Styles.paddingTop24, Styles.marginBottom32]}>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Attach your documents
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Add your documents here and you can upload only JPG, PNG & PDF with max 5MB
                  </Text>

                  <FileSelector
                    title={'Attach your PAN'}
                    type={1}
                    fileName={panImage}
                    error={panImageError}
                    docType={'image'}
                    onRemoveDoc={() => setPanImage('')}
                    onSelect={(uri) => setPanImage(uri)}
                  />

                  <FileSelector
                    title={'Attach your Photo'}
                    type={1}
                    fileName={phoneImage}
                    error={photoImageError}
                    docType={'image'}
                    onRemoveDoc={() => setPhotoImage('')}
                    onSelect={(uri) => setPhotoImage(uri)}
                  />

                  <FileSelector
                    title={'Attach your Signature'}
                    type={1}
                    fileName={signatureImage}
                    error={signatureImageError}
                    docType={'image'}
                    onRemoveDoc={() => setSignatureImage('')}
                    onSelect={(uri) => setSignatureImage(uri)}
                  />
                </View>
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
export default PersonalInfo;
