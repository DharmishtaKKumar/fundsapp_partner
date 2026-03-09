/* File : confirm-switch-detail.tsx
 * Description : confirm switch detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { OrderSuccessModal, OtpInputTextModal } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

const ConfirmSwitchDetail: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);
  const [switchSuccessModal, setSwitchSuccessModal] = useState<boolean>(false);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the primary button
  const _handleInvest = () => {
    setOtpInputTextStatus(true);
  };

  //Function to handle the success otp modal
  const _handleSuccessOtpModal = () => {
    setOtpInputTextStatus(false);
    setSwitchSuccessModal(true);
  };

  //Function to handle the success modal
  const _handleSuccessSwitchModal = () => {
    setSwitchSuccessModal(false);
    navigation.popToTop();
  };

  //INLINE COMPONENT
  const SwitchDetail = (data: Array) => {
    return (
      <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom8]}>
        <View style={[Styles.row]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            {data.title}
          </Text>

          {data.info == true && (
            <Icon
              name={'info'}
              size={CONSTANTS.Width14}
              color={COLORS.BLACK}
              style={[Styles.marginLeft4]}
            />
          )}
        </View>
        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.rubikMedium,
            Styles.colorCynder,
            data.under_line == true && Styles.dottedUnderlineBlack,
          ]}
        >
          {data.value}
        </Text>
      </View>
    );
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
                  Confirm Switch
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
                  style={[Styles.paddingHorizontal16, Styles.marginVertical16, Styles.spaceBetween]}
                >
                  <>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorIronSideGrey,
                        Styles.rubikRegular,
                      ]}
                    >
                      Switch out
                    </Text>
                    <View style={[Styles.rowCenter, Styles.paddingTop4]}>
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
                            Styles.paddingBottom8,
                          ]}
                        >
                          ICICI Prudential Large cap fund direct growth
                        </Text>
                      </View>
                    </View>
                  </>

                  {/* <Icon
                    name={'downward-two-arrow'}
                    size={CONSTANTS.Width16}
                    style={[Styles.marginVertical12]}
                    //   color={COLORS.BLACK}
                  /> */}

                  <Icon
                    name={'arrow'}
                    size={CONSTANTS.Width16}
                    style={[Styles.marginBottomMinus4, Styles.marginTop4]}
                    color={COLORS.DARKISH_SILVER}
                  />

                  <Icon
                    name={'arrow'}
                    size={CONSTANTS.Width16}
                    style={[Styles.marginTopMinus8, Styles.marginBottom10]}
                    color={COLORS.BLACK}
                  />

                  <>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorIronSideGrey,
                        Styles.rubikRegular,
                      ]}
                    >
                      Switch in
                    </Text>
                    <View style={[Styles.rowCenter, Styles.paddingTop4]}>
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
                            Styles.paddingBottom8,
                          ]}
                        >
                          ICICI Prudential Mid cap fund direct growth
                        </Text>
                      </View>
                    </View>
                  </>
                </View>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorWhite,
                  Styles.borderRadius24,
                  Styles.backgroundColorWhiteOpacity70,
                  Styles.padding24,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorCynder,
                    Styles.rubikMedium,
                  ]}
                >
                  Details
                </Text>

                <View style={[Styles.paddingTop16]}>
                  <SwitchDetail title={'Amount'} value={'₹500'} />
                  <SwitchDetail title={'Applicable NAV Date'} info={true} value={'08 Aug'} />
                  <SwitchDetail title={'No. of units'} value={'1.101'} />
                  <SwitchDetail title={'Exit load'} info={true} value={'₹1.1'} />
                </View>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorWhite,
                  Styles.borderRadius24,
                  Styles.backgroundColorWhiteOpacity70,
                  Styles.padding24,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorCynder,
                    Styles.rubikMedium,
                  ]}
                >
                  Capital gains
                </Text>

                <View style={[Styles.paddingTop16]}>
                  <SwitchDetail title={'LTCG'} value={'₹0'} />
                  <SwitchDetail title={'STCG'} value={'₹0'} />
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.paddingHorizontal16, Styles.paddingTop20, Styles.paddingBottom24]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handleInvest()}
              label={'Confirm'}
            />
          </View>
        </ImageBackground>
      </View>

      {OtpInputTextStatus && (
        <OtpInputTextModal
          button_label={'Verify'}
          show={OtpInputTextStatus}
          onClose={() => setOtpInputTextStatus(false)}
          onSubmit={() => _handleSuccessOtpModal()}
        />
      )}

      {switchSuccessModal && (
        <OrderSuccessModal
          show={switchSuccessModal}
          btnType={1}
          image_type={1}
          content={'Switch Successful'}
          message={
            'Your order has been confirmed. You will receive a confirmation email shortly with tracking details.'
          }
          label="Go Back"
          onClose={() => setSwitchSuccessModal(false)}
          onPress={() => _handleSuccessSwitchModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default ConfirmSwitchDetail;
