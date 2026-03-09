/* File : privacy-policy.tsx
 * Description : privacy policy
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const PrivacyPolicy: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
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
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom24]}>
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
                  Privacy Policy
                </Text>
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                We value your trust and are committed to safeguarding your personal information.
                This Privacy Policy explains how we collect, use, and protect your data on FundsApp.
              </Text>

              <View style={[Styles.paddingTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Information We Collect
                </Text>

                <View style={[Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    We may collect personal details like your name, contact information, PAN, date
                    of birth, and bank details for KYC and transactions. We also collect app usage
                    data to improve your experience.
                  </Text>
                </View>
              </View>

              <View style={[Styles.paddingTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  How We Use Your Information
                </Text>

                <View style={[Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Your data is used to :
                  </Text>

                  <View style={[Styles.rowCenter, Styles.paddingLeft12]}>
                    <View
                      style={[
                        Styles.heightWidth4,
                        Styles.backgroundColorBlack,
                        Styles.borderRadius12,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Complete KYC and regulatory checks
                    </Text>
                  </View>

                  <View style={[Styles.rowCenter, Styles.paddingLeft12, Styles.paddingTop2]}>
                    <View
                      style={[
                        Styles.heightWidth4,
                        Styles.backgroundColorBlack,
                        Styles.borderRadius12,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Send important updates and notifications
                    </Text>
                  </View>

                  <View style={[Styles.rowCenter, Styles.paddingLeft12, Styles.paddingTop2]}>
                    <View
                      style={[
                        Styles.heightWidth4,
                        Styles.backgroundColorBlack,
                        Styles.borderRadius12,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Improve app features and investment recommendations
                    </Text>
                  </View>
                  <View style={[Styles.rowCenter, Styles.paddingLeft12, Styles.paddingTop2]}>
                    <View
                      style={[
                        Styles.heightWidth4,
                        Styles.backgroundColorBlack,
                        Styles.borderRadius12,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Prevent fraud and ensure security
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Data Protection
                </Text>

                <View style={[Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    We use industry-standard encryption and security protocols to protect your
                    information. We never share your data without consent unless required by law.
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default PrivacyPolicy;
