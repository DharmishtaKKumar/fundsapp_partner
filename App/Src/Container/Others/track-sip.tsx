/* File : track-sip.tsx
 * Description : track sip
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

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const TrackSip: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the report detail
  const _handleList = (type: number) => {
    if (type == 1) {
      navigation.navigate('sip-list', {
        selected_tab_id: 1,
      });
    } else {
      navigation.navigate('swp-list', {
        selected_tab_id: 1,
      });
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom12]}>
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
                Track & Manage SIPs and SWPs
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.rowCenter,
                Styles.spaceBetween,
                Styles.borderRadius16,
                Styles.marginBottom8,
              ]}
              onPress={() => _handleList(1)}
            >
              <View style={[Styles.rowCenter]}>
                <Icon
                  name={'daily-sip'}
                  size={CONSTANTS.Width20}
                  color={COLORS.BLACK}
                  style={[Styles.marginRight8]}
                />
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                  ]}
                >
                  SIPs
                </Text>
              </View>
              <Icon
                name={'arrow'}
                size={CONSTANTS.Width16}
                color={COLORS.IRONSIDE_GREY}
                style={[Styles.transForm270]}
              />
            </TouchableOpacity>

            <View
              style={[Styles.height1, Styles.backgroundColorWhiteOpacity10, Styles.marginBottom8]}
            />

            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.rowCenter,
                Styles.spaceBetween,
                Styles.borderRadius16,
                Styles.marginBottom8,
              ]}
              onPress={() => _handleList(2)}
            >
              <View style={[Styles.rowCenter]}>
                <Icon
                  name={'bag-timer'}
                  size={CONSTANTS.Width20}
                  color={COLORS.BLACK}
                  style={[Styles.marginRight8]}
                />
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                  ]}
                >
                  SWPs
                </Text>
              </View>
              <Icon
                name={'arrow'}
                size={CONSTANTS.Width16}
                color={COLORS.IRONSIDE_GREY}
                style={[Styles.transForm270]}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default TrackSip;
