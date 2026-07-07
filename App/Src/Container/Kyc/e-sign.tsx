/* File :e-sign.tsx
 * Description :e-sign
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
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, object | undefined>;

// Define the type for component props
type EsignProps = {
  isKycComplaint?: boolean;
};
// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Esign: React.FC = (props: EsignProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKyc, setIsKyc] = useState<string>(props?.route?.params.is_kycComplaint);
  const [isSwitch, setIsSwitch] = useState<boolean>(false);

  useEffect(() => {
    setIsKyc(props.route.params.is_kycComplaint);
  }, [props.route.params.is_kycComplaint]);
  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // ===== NEW: GET kyc/esign/verify (Bearer access_token) → navigate to kyc-complete =====
  async function _handlePrimaryButton() {
    setApiLoading(true);
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = true;
    const api = 'kyc/esign/verify';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {};
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(token, response));
      if (response.status_code == 200) {
        navigation.navigate('kyc-complete', {
          is_kycComplaint: isKyc,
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
    // setTimeout(() => {
    //   setApiLoading(false);
    //   navigation.navigate('kyc-complete', { is_kycComplaint: isKyc });
    // }, 300);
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
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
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
                E-sign documents
              </Text>
              <View style={[Styles.paddingTop4, Styles.paddingBottom32]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Your account opening agreement has been created. Please e-sign it by clicking the
                  button below.{' '}
                </Text>
              </View>

              <Image
                source={Images.esign_proof}
                style={[
                  Styles.height307,
                  Styles.width360,
                  Styles.marginHorizontalMinus16,
                  Styles.marginBottom16,
                ]}
                resizeMode="cover"
              />
              <View style={[Styles.row]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[Styles.paddingTop2]}
                  onPress={() => setIsSwitch(!isSwitch)}
                >
                  <Icon
                    name={isSwitch ? 'selected-square-2' : 'unselect-square'}
                    size={CONSTANTS.Width16}
                    color={isSwitch ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                    style={[Styles.marginRight4]}
                  />
                </TouchableOpacity>

                <View style={[Styles.row, Styles.flexOne]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    I agree to the Fundsapp{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorPrimary,
                      ]}
                    >
                      T & C.
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.flexOne,
                      ]}
                    >
                      Also, I assure that I will read KIM & SID of funds before investments.
                    </Text>
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={!isSwitch && true}
              onPress={() => _handlePrimaryButton()}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default Esign;
