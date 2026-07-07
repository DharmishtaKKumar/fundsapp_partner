/* File :bank-details.tsx
 * Description :bank-details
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';
import { OrderSuccessModal, VerifyKycModal } from '../../Components/Modals';
import { CustomTextInput } from '../../Components/TextInputs';
import { RadioGroup } from '../../Components/Form-Elements';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the type for component props
type BankDetailsProps = {
  bank_details?: object;
  is_bank_mandate?: boolean;
};
// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

BANKS = [
  {
    id: 1,
    name: 'Eastern Metropolitan Banking Group',
  },
  {
    id: 2,
    name: 'Continental Allied Banking Corporation',
  },
  {
    id: 3,
    name: 'National Wealth Management & Finance Co.',
  },
  {
    id: 4,
    name: 'Pinnacle Heritage Capital Banking Ltd.',
  },
  {
    id: 5,
    name: 'First Continental Investment & Trust Co.',
  },
  {
    id: 6,
    name: 'United Sovereign Trust & Investment Bank',
  },
];

const ACCOUNT_TYPE = [
  {
    id: 1,
    name: 'Savings',
  },
  {
    id: 2,
    name: 'Current',
  },
];

const BankDetails: React.FC = (props: BankDetailsProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();
  const route = useRoute<RouteType>();

  const accountHolderNameRef = useRef<TextInput>(null);
  const accountNumberRef = useRef<TextInput>(null);
  const confirmAccountNumberRef = useRef<TextInput>(null);
  const ifscCodeRef = useRef<TextInput>(null);
  const [bankDetail, setBanKDetail] = useState(props?.route?.params?.bank_detail);

  const [apiLoading, setApiLoading] = useState<boolean>(false);

  const [isBankMandate, setIsBankMandate] = useState<boolean>(route?.params?.is_bank_mandate);
  const [accountHolderName, setAccountHolderName] = useState<string>('');
  const [accountHolderNameError, setAccountHolderNameError] = useState<string>('');
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [accountNumberError, setAccountNumberError] = useState<string>('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState<string>('');
  const [confirmAccountNumberError, setConfirmAccountNumberError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [selectedAccountType, setSelectedAccountType] = useState<number>(1);
  const [ifscCode, setIfscCode] = useState<string>('');
  const [ifscCodeError, setIfscCodeError] = useState<string>('');
  const [VerifyKycStatus, setVerifyKycStatus] = useState<boolean>(false);
  const [isPrimary, setIsPrimary] = useState<boolean>(false);

  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [savedBankData, setSavedBankData] = useState<any>(null);
  console.log('setIsBankMandate:', setIsBankMandate);

  useEffect(() => {
    setBanKDetail(props?.route.params?.bank_detail);
  }, [props?.route?.params?.bank_detail]);

  useEffect(() => {
    setAccountHolderNameError('');
  }, [accountHolderName]);

  useEffect(() => {
    setAccountNumberError('');
  }, [accountNumber]);

  useEffect(() => {
    setConfirmAccountNumberError('');
  }, [confirmAccountNumber]);

  useEffect(() => {
    setIfscCodeError('');
  }, [ifscCode]);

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

  //Function to handle the account type
  const _handleAccountType = (id: number) => {
    setSelectedAccountType(id);
  };

  //Function to validate
  const _validation = () => {
    const IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
    if (accountHolderName.length == 0) {
      setAccountHolderNameError('Please enter the name');
      return false;
    } else if (accountNumber.length == 0) {
      setAccountNumberError('Please enter the account number');
      return false;
    } else if (confirmAccountNumber.length == 0) {
      setConfirmAccountNumberError('Please enter the account number');
      return false;
    } else if (accountNumber !== confirmAccountNumber) {
      setConfirmAccountNumberError('Account number is mismatch');
      return false;
    } else if (ifscCode.length == 0) {
      setIfscCodeError('Please enter the IFSC code');
      return false;
    }
    if (IFSC_Regex.test(ifscCode) == false) {
      setIfscCodeError('Enter a valid IFSC code');
      return false;
    }
    return true;
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    const is_valid = _validation();
    if (is_valid == true) {
      _saveBank();
    }
  }

  // ===== NEW: save bank account — POST kyc/save-bank (Bearer access_token) =====
  // UPI is ignored on this screen; verification is done via the bank account details
  async function _saveBank() {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'kyc/save-bank';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {
      upi_id: '',
      account_details: {
        bank_id: bankDetail?.id ?? 0,
        account_holder_name: accountHolderName,
        account_number: accountNumber,
        bank_account_type: selectedAccountType,
        ifsc: ifscCode,
      },
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        // bank details to show on bank-verified (response data, falling back to entered values)
        const data = response?.data ?? {};
        setSavedBankData({
          bank_name: data.bank_name ?? bankDetail?.name ?? '',
          icon: bankDetail?.icon,
          account_holder_name: data.account_holder_name ?? data.account_holder ?? accountHolderName,
          account_number: data.account_number ?? accountNumber,
          ifsc: data.ifsc ?? ifscCode,
        });
        if (isBankMandate == true) {
          setSuccessModalStatus(true);
        } else {
          setVerifyKycStatus(true);
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  //Function to handle the success modal
  const _handleSuccessModal = () => {
    setSuccessModalStatus(false);
    navigation.popToTop();
  };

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
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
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
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Enter bank details
                </Text>
              </View>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.rowCenter,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.paddingHorizontal16,
                  Styles.paddingVertical12,
                  Styles.backgroundColorGreyOpacity10,
                  Styles.borderRadius16,
                ]}
              >
                <Image
                  source={bankDetail?.icon}
                  style={[Styles.heightWidth32, Styles.marginRight8]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  {bankDetail?.name}
                </Text>
              </View>

              <View style={[Styles.marginTop24]}>
                <CustomTextInput
                  id="account_holder_name"
                  prefix={null}
                  suffix={null}
                  label="Account holder name"
                  value={accountHolderName}
                  inputRef={accountHolderNameRef}
                  error={accountHolderNameError}
                  placeHolder="Enter name"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={20}
                  keyboardType="none"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setAccountHolderName(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('accountHolderName')}
                  autoCompleteType="none"
                  onSubmitEditing={() => accountNumberRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  id="account_holder_number"
                  prefix={null}
                  suffix={null}
                  label="Account number"
                  value={accountNumber}
                  inputRef={accountNumberRef}
                  error={accountNumberError}
                  placeHolder="Enter account number"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={20}
                  keyboardType="number-pad"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setAccountNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('accountNumber')}
                  autoCompleteType="none"
                  onSubmitEditing={() => confirmAccountNumberRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  id="confirm_account_number"
                  prefix={null}
                  suffix={null}
                  label="Confirm Account number"
                  value={confirmAccountNumber}
                  inputRef={confirmAccountNumberRef}
                  error={confirmAccountNumberError}
                  placeHolder="Confirm account number"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={20}
                  keyboardType="number-pad"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setConfirmAccountNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('confirm_account_number')}
                  autoCompleteType="none"
                  onSubmitEditing={() => ifscCodeRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <RadioGroup
                  data={ACCOUNT_TYPE}
                  label={'Account type'}
                  isMandatory={true}
                  selectedItem={selectedAccountType}
                  onSelectItem={_handleAccountType}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  id="ifsc_code"
                  prefix={null}
                  suffix={null}
                  label="IFSC Code"
                  value={ifscCode}
                  inputRef={ifscCodeRef}
                  error={ifscCodeError}
                  placeHolder="Enter IFSC code"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={11}
                  keyboardType="none"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setIfscCode(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('ifscCode')}
                  autoCompleteType="none"
                  onSubmitEditing={() => ifscCodeRef.current?.focus()}
                />
              </View>

              {isBankMandate && (
                <View>
                  <View style={[Styles.rowCenter, Styles.paddingTop16]}>
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[Styles.rowCenter]}
                      onPress={() => setIsPrimary(!isPrimary)}
                    >
                      <Icon
                        name={isPrimary ? 'selected-square-2' : 'unselect-square'}
                        size={CONSTANTS.Width16}
                        color={isPrimary ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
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
                      Set as Primary
                    </Text>
                  </View>
                  <View
                    style={[
                      Styles.row,
                      Styles.borderWidth1,
                      Styles.borderColorPrimary,
                      Styles.backgroundColorPureWhite,
                      Styles.padding12,
                      Styles.borderRadius12,
                      Styles.marginTop16,
                    ]}
                  >
                    <Icon
                      name="info"
                      size={CONSTANTS.Width16}
                      color={COLORS.PRIMARY_COLOR}
                      style={[Styles.marginRight8]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorPrimary,
                        Styles.rubikRegular,
                        Styles.width270,
                      ]}
                    >
                      We will debit ₹1 from your account to verify the details. We will refund this
                      once the verification is complete .
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Verify Bank'}
            />
          </View>
        </ImageBackground>
      </View>

      {VerifyKycStatus && (
        <VerifyKycModal
          show={VerifyKycStatus}
          type={2}
          title={'Verifying your bank. Please wait'}
          content={'This usually takes a few seconds. Do not press back or close the app.'}
          label={'Complete application'}
          bank_data={savedBankData}
        />
      )}

      {successModalStatus && (
        <OrderSuccessModal
          show={successModalStatus}
          btnType={1}
          image_type={1}
          content={'Bank Account Added Successfully'}
          message={'You are now ready to start transactions and set up mandates.'}
          label="Ok"
          onClose={() => setSuccessModalStatus(false)}
          onPress={() => _handleSuccessModal()}
        />
      )}
    </SafeAreaView>
  );
};
export default BankDetails;
