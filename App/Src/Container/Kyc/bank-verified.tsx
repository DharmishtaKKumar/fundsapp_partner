/* File :bank-verified.tsx
 * Description :bank-verified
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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, object | undefined>;

type BankVerifiedProps = {
  type?: number;
};

// Shape of the bank details passed via navigation params
type BankData = {
  icon?: string;
  bank_name?: string;
  masked_account_number?: string;
  account_number?: string;
  account_holder_name?: string;
  ifsc?: string;
};

type BankVerifiedRouteProp = RouteProp<{ params: { bank_data?: BankData } }, 'params'>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const BankVerified: React.FC<BankVerifiedProps> = (props: BankVerifiedProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();
  const route = useRoute<BankVerifiedRouteProp>();

  // ===== NEW: bank details passed from the kyc/save-bank response =====
  const bankData = route?.params?.bank_data ?? {};
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKycComplaint, setIsKycComplaint] = useState<boolean>(true);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };
  console.log('setIsKycComplaint', setIsKycComplaint, props?.type);

  // ===== NEW: GET kyc/esign/initiate (Bearer access_token) → navigate to e-sign =====
  async function _handlePrimaryButton() {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = true;
    const api = 'kyc/esign/initiate';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {};
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), 'token : ', token);
      if (response.status_code == 200) {
        navigation.navigate('e-sign', {
          is_kycComplaint: isKycComplaint,
          digio_url: response?.data?.digio_url,
        });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
    // ===== ORIGINAL CODE (commented out) =====
    // navigation.navigate('e-sign', { is_kycComplaint: isKycComplaint });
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
                Bank account verified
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

              <View style={[Styles.paddingTop40, Styles.alignItemsCenter]}>
                <Image source={Images.done_success} style={[Styles.height100, Styles.width100]} />
              </View>

              <View
                style={[
                  Styles.marginTop32,
                  Styles.backgroundColorGreyOpacity10,
                  Styles.padding16,
                  Styles.borderWidth1,
                  Styles.borderRadius12,
                  Styles.borderColorWhite,
                ]}
              >
                <View style={[Styles.row]}>
                  <Image
                    source={bankData?.icon ? bankData.icon : Images.axis_icon}
                    style={[Styles.heightWidth32, Styles.marginRight8]}
                  />

                  <View>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.paddingBottom8,
                      ]}
                    >
                      {bankData?.bank_name ?? ''}
                    </Text>
                    <View style={[Styles.rowCenter]}>
                      <View
                        style={[
                          Styles.heightWidth4,
                          Styles.backgroundIronsideGrey,
                          Styles.marginRight2,
                          Styles.borderRadius10,
                        ]}
                      />
                      <View
                        style={[
                          Styles.heightWidth4,
                          Styles.backgroundIronsideGrey,
                          Styles.marginRight2,
                          Styles.borderRadius10,
                        ]}
                      />
                      <View
                        style={[
                          Styles.heightWidth4,
                          Styles.backgroundIronsideGrey,
                          Styles.marginRight2,
                          Styles.borderRadius10,
                        ]}
                      />
                      <View
                        style={[
                          Styles.heightWidth4,
                          Styles.backgroundIronsideGrey,
                          Styles.marginRight2,
                          Styles.borderRadius10,
                        ]}
                      />
                      <Text>
                        {(bankData?.masked_account_number ?? bankData?.account_number ?? '')
                          .toString()
                          .slice(-4)}
                      </Text>
                    </View>

                    <View style={[Styles.rowCenter]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        {bankData?.account_holder_name ?? ''}{' '}
                      </Text>
                      <View
                        style={[
                          Styles.heightWidth6,
                          Styles.backgroundIronsideGrey,
                          Styles.marginLeft1,
                          Styles.marginRight2,
                          Styles.borderRadius10,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        IFSC:{bankData?.ifsc ?? ''}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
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
export default BankVerified;
