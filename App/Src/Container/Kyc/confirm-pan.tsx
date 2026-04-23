/* File :confirm-pan.tsx
 * Description : confirm pan step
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';
import { WhyBasket } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ConfirmPan: React.FC = () => {
  const route = useRoute<RootStackParamList>();

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKyc, setIsKyc] = useState<boolean>(route.params.is_kyc);
  const [kycVerifiedStatus, setKycVerifiedStatus] = useState<boolean>(false);

  console.log('setIsKyc', setIsKyc);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function to handle the primary button
  // async function _handlePrimaryButton(type: number) {
  //   setApiLoading(true);
  //   if (type == 1) {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       // setKycVerifiedStatus(true);
  //       navigation.navigate('kyc-steps', { current_step: 2 });
  //     }, 300);
  //   } else {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       setKycVerifiedStatus(false);
  //       navigation.navigate('kyc-steps', { current_step: 2 });
  //     }, 300);
  //   }
  // }

  async function _handlePrimaryButton() {
    setApiLoading(true);
    setTimeout(() => {
      setApiLoading(false);
      navigation.navigate('kyc-steps', { current_step: 4 });
    }, 300);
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
                Confirm your PAN details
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
                  Auto fetched from Digilocker
                </Text>
              </View>

              <Image
                source={Images.pan}
                style={[Styles.height188, Styles.width312, Styles.marginTop32]}
                resizeMode="contain"
              />

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                  Styles.textAlignCenter,
                ]}
              >
                Make sure all details are correct before continuing
              </Text>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              is_regular={true}
              onPress={() => _handlePrimaryButton()}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>

      {kycVerifiedStatus && (
        <WhyBasket
          show={kycVerifiedStatus}
          type={1}
          title={isKyc ? 'KYC verification required' : 'KYC verified'}
          content={
            isKyc
              ? 'You are not a KYC verified user. Please complete your KYC to start investing'
              : 'You are a KYC verified user. Please complete other steps to start investing,'
          }
          label={isKyc ? 'Complete e-sign' : 'Complete application'}
          onClose={() => _handlePrimaryButton()}
        />
      )}
    </SafeAreaView>
  );
};
export default ConfirmPan;
