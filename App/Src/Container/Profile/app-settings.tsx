/* File : app-setting.tsx
 * Description : app settings
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { GradientSwitch } from '../../Components/Buttons';

function AppSettings(): React.JSX.Element {
  const scrollRef = useRef<ScrollView>(null);
  const navigation = useNavigation();

  const [isDarkThemeEnabled, setDarkThemeEnabled] = useState<boolean>(false);
  const [isNotificationEnabled, setNotificationEnabled] = useState<boolean>(true);

  const _handleNavigation = (id: string) => {
    if (id == 'change-pin') {
      navigation.navigate(id);
    }
  };

  const ProfileItem = (props: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => _handleNavigation(props.navigationId)}
        style={[
          Styles.row,
          Styles.spaceBetween,
          Styles.alignItemsCenter,
          Styles.paddingVertical6,
          props.isClose != true && { borderBottomWidth: 1, borderBottomColor: 'white' },
        ]}
      >
        <View style={[Styles.row, Styles.alignItemsCenter]}>
          <Icon
            name={props.icon}
            size={CONSTANTS.Width16}
            color={props.isClose ? '#D66759' : COLORS.CYNDER}
          />
          <View style={[Styles.marginLeft8]}>
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize14,
                props.isClose ? { color: '#D66759' } : Styles.colorCynder,
              ]}
            >
              {props?.label ?? ''}
            </Text>
          </View>
        </View>

        {props?.label == 'Dark Theme' ? (
          <GradientSwitch value={isDarkThemeEnabled} onValueChange={setDarkThemeEnabled} />
        ) : props?.label == 'Notifications' ? (
          <GradientSwitch value={isNotificationEnabled} onValueChange={setNotificationEnabled} />
        ) : (
          <View style={[Styles.transForm270]}>
            <Icon name={'arrow'} size={CONSTANTS.Width16} color={COLORS.CYNDER} />
          </View>
        )}
      </TouchableOpacity>
    );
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
              <HeaderTab
                navigationEnabled={true}
                type={1}
                screen_name={'App Settings'}
                icon={false}
              />
            </View>

            <View style={[Styles.paddingHorizontal16]}>
              <View style={Styles.marginTop16}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.colorCynder,
                    Styles.lineHeight16,
                  ]}
                >
                  App Preference
                </Text>
              </View>
              <View style={[Styles.marginTop8]}>
                <ProfileItem label={'Dark Theme'} icon={'moon'} />
                <ProfileItem label={'Notifications'} icon={'notification'} />
              </View>
            </View>

            <View style={[Styles.paddingHorizontal16]}>
              <View style={Styles.marginTop16}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.colorCynder,
                    Styles.lineHeight16,
                  ]}
                >
                  Privacy & Security
                </Text>
              </View>
              <View style={[Styles.marginTop8]}>
                <ProfileItem label={'Change MPIN'} icon={'key'} navigationId={'change-pin'} />
                <ProfileItem label={'Close fundsapp Account'} isClose icon={'close-circle'} />
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default AppSettings;
