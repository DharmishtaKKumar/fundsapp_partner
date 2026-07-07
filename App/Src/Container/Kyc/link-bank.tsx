/* File :link-bank.tsx
 * Description : link bank
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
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
import { _formatDate } from '../../../Helper/converter';
import { VerifyKycModal, VerifyUpiPaymentModal } from '../../Components/Modals';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const LinkBank: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [_apiLoading, setApiLoading] = useState(false);
  const [VerifyUpiPaymentStatus, setVerifyUpiPaymentStatus] = useState<boolean>(false);
  const [selectLinkType, setSelectLinkType] = useState<number>(null);
  const [VerifyKycStatus, setVerifyKycStatus] = useState<boolean>(false);
  const [savedBankData, setSavedBankData] = useState<any>(null);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the bank link
  const _handleSelectLink = (id: number) => {
    setSelectLinkType(id);
    if (id == 1) {
      // UPI option → open the UPI payment modal immediately
      setTimeout(() => {
        setVerifyUpiPaymentStatus(true);
      }, 300);
    } else if (id == 2) {
      // Manual option → navigate to select-bank immediately
      navigation.navigate('select-bank');
    }
  };

  // ===== NEW: UPI verification — POST kyc/save-bank with only upi_id (Bearer access_token) =====
  async function _saveBankUpi(upiId: string) {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'kyc/save-bank';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {
      upi_id: upiId, // entered UPI id → backend verifies via UPI
      account_details: {
        bank_id: 0,
        account_holder_name: '',
        account_number: '',
        bank_account_type: 0,
        ifsc: '',
      },
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setSavedBankData(response?.data ?? null); // pass through to bank-verified
        setVerifyUpiPaymentStatus(false); // close UPI modal
        setVerifyKycStatus(true); // show "Verifying your UPI ID"
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // Function to handle the primary button
  async function _handlePrimaryButton(type: number) {
    setApiLoading(true);
    if (type == 1) {
      setApiLoading(false);
      if (selectLinkType == 1) {
        setTimeout(() => {
          setVerifyUpiPaymentStatus(true);
        }, 300);
      } else {
        navigation.navigate('select-bank');
      }
    } else if (type == 2) {
      setTimeout(() => {
        setApiLoading(false);
        setVerifyUpiPaymentStatus(false);
      }, 300);
    } else if (type == 3) {
      setTimeout(() => {
        setApiLoading(false);
        setVerifyUpiPaymentStatus(false);
        setVerifyKycStatus(true);
      }, 300);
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
                Link your bank account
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
                  ₹1 will be debited from the account and refunded within 24 hours
                </Text>
              </View>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.backgroundColorGreyOpacity10,
                  Styles.padding16,
                  Styles.borderRadius12,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    Verify bank with UPId
                  </Text>
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleSelectLink(1)}
                  >
                    <Icon
                      name={selectLinkType == 1 ? 'selected-circle' : 'unselected-radio'}
                      size={CONSTANTS.Width20}
                      color={selectLinkType == 1 ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                      style={[Styles.marginRight4]}
                    />
                  </TouchableOpacity>
                </View>

                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  ₹1 will be debited
                </Text>

                <View style={[Styles.paddingTop8, Styles.rowCenter]}>
                  <Image
                    source={Images.phonepe_square}
                    style={[Styles.heightWidth24, Styles.marginRight8]}
                  />
                  <Image
                    source={Images.googlepay_square}
                    style={[Styles.heightWidth24, Styles.marginRight8]}
                  />

                  <Image
                    source={Images.paytm_square}
                    style={[Styles.heightWidth24, Styles.marginRight8]}
                  />
                  <Image
                    source={Images.amazonpay_square}
                    style={[Styles.heightWidth24, Styles.marginRight8]}
                  />
                  <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight18,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      +5 more
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.padding16,
                  Styles.borderRadius12,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    Enter bank details manually
                  </Text>
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleSelectLink(2)}
                  >
                    <Icon
                      name={selectLinkType == 2 ? 'selected-circle' : 'unselected-radio'}
                      size={CONSTANTS.Width20}
                      color={selectLinkType == 2 ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                      style={[Styles.marginRight4]}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* {selectLinkType != null && (
            <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
              <PrimaryButton
                loading={apiLoading}
                type={2}
                disabled={false}
                onPress={() => _handlePrimaryButton(1)}
                label={'Continue'}
              />
            </View>
          )} */}
        </ImageBackground>
      </View>

      {VerifyUpiPaymentStatus && (
        <VerifyUpiPaymentModal
          show={VerifyUpiPaymentStatus}
          title={'Verify via UPI payments'}
          sub_title={'₹1 will be debited from your account '}
          content={'₹1 will be debited from your account '}
          label={'Complete application'}
          onClose={() => _handlePrimaryButton(2)}
          onSubmit={(upiId) => _saveBankUpi(upiId)}
        />
      )}

      {VerifyKycStatus && (
        <VerifyKycModal
          show={VerifyKycStatus}
          type={1}
          title={'Verifying your UPI ID'}
          content={'This usually takes a few seconds. Do not press back or close the app.'}
          label={'Complete application'}
          bank_data={savedBankData}
        />
      )}
    </SafeAreaView>
  );
};
export default LinkBank;
