/* File : initial-kyc-step.tsx
 * Description : initial kyc step
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  list: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const KYC_LIST = [
  { id: 1, name: 'PAN (Permanent Account Number)' },
  {
    id: 2,
    name: 'Aadhaar number',
  },
];

export default function InitialKycStep(): React.JSX.Element {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // configure-pin API
  async function _handlePrimaryButton() {
    setApiLoading(true);
    setTimeout(() => {
      setApiLoading(false);
      navigation.navigate('pan-verification');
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
                  Styles.fontSize18,
                  Styles.lineHeight26,
                  Styles.rubikSemibold,
                  Styles.colorCynder,
                ]}
              >
                Complete your KYC in under few minutes to get started
              </Text>

              <View style={[Styles.paddingTop12, Styles.row, Styles.paddingBottom24]}>
                <View
                  style={[
                    Styles.paddingHorizontal6,
                    Styles.paddingVertical2,
                    Styles.backgroundColorWater,
                    Styles.borderRadius6,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorPrimary,
                    ]}
                  >
                    Instant Account Creation
                  </Text>
                </View>

                <View
                  style={[
                    Styles.paddingHorizontal6,
                    Styles.paddingVertical2,
                    Styles.backgroundColorWater,
                    Styles.borderRadius6,
                    Styles.marginLeft8,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorPrimary,
                    ]}
                  >
                    Digital Verification
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                Keep these information handy
              </Text>

              <View>
                {KYC_LIST.map((item, index) => {
                  return (
                    <View key={index} style={[Styles.paddingTop16, Styles.rowCenter]}>
                      <Icon
                        name={'check-mark'}
                        size={CONSTANTS.Width16}
                        color={COLORS.BLACK}
                        style={[Styles.marginRight4]}
                      />
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Complete your KYC'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
export default InitialKycStep;
