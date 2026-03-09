/* File : withdraw.tsx
 * Description : withdraw funds
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../../Components/Buttons';
import { OrderSuccessModal } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

const Withdraw: React.FC = () => {
  const inputRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [withdrawAmount, setWithdrawAmount] = useState<string>('100');
  const [amountError, setAmountError] = useState<string>('');
  const [isWithdrawAmount, setIsWithdrawAmount] = useState<boolean>(false);
  const [isWithdrawModal, setIsWithdrawModal] = useState<boolean>(false);

  useEffect(() => {
    setAmountError('');
  }, [withdrawAmount]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to validate
  const _validatation = () => {
    if (!isWithdrawAmount) {
      if (withdrawAmount == 0) {
        setAmountError('Please enter the amount');
        return false;
      } else if (withdrawAmount < 50) {
        setAmountError('Min. amount should be ₹50');
        return false;
      }
    }

    return true;
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    const is_valid = _validatation();
    if (is_valid == true) {
      setIsWithdrawModal(true);
    }
  };

  //Function to handle the success modal
  const _handleSuccessSwitchModal = () => {
    setIsWithdrawModal(false);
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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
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
                  Withdraw
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.backgroundColorWhiteOpacity70,
                ]}
              >
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.marginVertical16,
                    Styles.spaceBetween,
                  ]}
                >
                  <View style={[Styles.row]}>
                    <Image
                      source={Images.icici}
                      style={[Styles.height32, Styles.width32, Styles.marginRight6]}
                    />
                    <View>
                      <Text
                        style={[
                          Styles.width234,
                          Styles.fontSize12,
                          Styles.lineHeight18,
                          Styles.rubikMedium,
                          Styles.colorCynder,
                        ]}
                      >
                        ICICI Prudential Large cap fund direct growth
                      </Text>

                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight15,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        ₹500.90 available for withdraw
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop40]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                    Styles.textAlignCenter,
                  ]}
                >
                  Enter amount*
                </Text>

                <View style={[Styles.alignItemsCenter]}>
                  <View style={[Styles.rowCenter, Styles.alignItemsCenter]}>
                    <Text
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                      ]}
                    >
                      ₹
                    </Text>
                    <TextInput
                      value={
                        isWithdrawAmount
                          ? '500.90'
                          : withdrawAmount.length == 100
                          ? ''
                          : _formatToRupees(withdrawAmount)
                      }
                      style={[
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                        Styles.marginTop4,
                      ]}
                      onBlur={() => setWithdrawAmount(_formatToRupees(withdrawAmount))}
                      ref={inputRef}
                      keyboardType={'number-pad'}
                      returnKeyType={'done'}
                      maxLength={9}
                      onChangeText={(val) => setWithdrawAmount(val)}
                    />
                  </View>

                  <View
                    style={[Styles.height1, Styles.backgroundColorLightishSilver, Styles.width236]}
                  />
                  {amountError.length != 0 && (
                    <View style={[Styles.marginTop2]}>
                      <Text
                        style={[
                          Styles.rubikRegular,
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorLavaRed,
                        ]}
                      >
                        {'* '}
                        {amountError}
                      </Text>
                    </View>
                  )}

                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.paddingTop10, Styles.rowCenter]}
                    onPress={() => setIsWithdrawAmount(!isWithdrawAmount)}
                  >
                    <Icon
                      name={isWithdrawAmount ? 'selected-square-2' : 'unselect-square'}
                      size={CONSTANTS.Width16}
                      color={isWithdrawAmount ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                      style={[Styles.marginRight4]}
                    />

                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Redeem all
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Withdraw'}
            />
          </View>
        </ImageBackground>
      </View>

      {isWithdrawModal && (
        <OrderSuccessModal
          show={isWithdrawModal}
          btnType={1}
          image_type={1}
          content={'Order place successfully'}
          message={
            'Your order has been confirmed. You will receive a confirmation email shortly with tracking details.'
          }
          label="Create Mandate"
          onClose={() => setIsWithdrawModal(false)}
          onPress={() => _handleSuccessSwitchModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default Withdraw;
