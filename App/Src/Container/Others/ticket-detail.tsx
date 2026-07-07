/* File : ticket-detail.tsx
 * Description : ticket detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useRef, useCallback } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import { TouchableOpacity } from 'react-native';
import Icon from '../../../Assets/icon';
import { Image } from 'react-native';

export default function TicketDetail(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const scrollRef = useRef<ScrollView>(null);

  // useFocusEffect(
  //   useCallback(() => {
  //     setActiveSections([0]);
  //   }, []),
  // );

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // handle button
  const _handlePastChat = () => {
    navigation.navigate('tickets');
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            ref={scrollRef}
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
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
                  Ticket Details
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.padding12,
                  Styles.marginBottom12,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Ticket ID
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize18,
                        Styles.lineHeight20,
                        Styles.rubikSemibold,
                        Styles.colorCynder,
                      ]}
                    >
                      #FA1345
                    </Text>
                  </View>
                  <View
                    style={[
                      Styles.backgroundColorChineseGreen,
                      Styles.borderRadius4,
                      Styles.padding4,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.rubikRegular,
                        Styles.colorSeaGreen,
                      ]}
                    >
                      Active query
                    </Text>
                  </View>
                </View>

                <View style={[Styles.paddingVertical12]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Subject
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Incorrect portfolio display
                  </Text>
                </View>

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Issued Date
                </Text>

                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  04 Jul 2025, 14:33 PM
                </Text>

                <View style={[Styles.paddingVertical12]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Description
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    I have noticed a discrepancy in the portfolio amount displayed in the app. The
                    current value does not match my actual investment amount. Despite refreshing
                    multiple times and checking across different sections, the numbers remain
                    inconsistent.
                  </Text>
                </View>

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Attachments
                </Text>

                <Image source={Images.aadhaar} style={[Styles.heightWidth64]} />

                <View style={[Styles.paddingTop12]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Last Updated
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    05 Jul 2025, 18:54 PM
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.marginTop12, Styles.marginBottom30, Styles.alignItemsCenter]}
                onPress={() => _handlePastChat()}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight24,
                    Styles.rubikSemibold,
                    Styles.colorPrimary,
                    Styles.textAlignCenter,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  View Past Chat
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default TicketDetail;
