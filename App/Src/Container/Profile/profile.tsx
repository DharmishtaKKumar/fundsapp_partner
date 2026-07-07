/* File : profile.tsx
 * Description : profile
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef, useContext } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { GradientSwitch } from '../../Components/Buttons';
import { FileSelector } from '../../Components/Form-Elements';
import { LogoutModal } from '../../Components/Modals';
import { AuthContext } from '../../../Navigator/router';

function Profile(): React.JSX.Element {
  const scrollRef = useRef<ScrollView>(null);
  const navigation = useNavigation();

  const { signOut } = useContext<AuthContextProps>(AuthContext);

  // const [profileImage] = useState(Images.profile_picture);
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [profileImage, setProfileImage] = useState(Images.profile_picture);
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  const _handleNavigation = (id: string) => {
    console.log('id', id);
    if (id == 'add-nominee') {
      navigation.navigate('add-nominee', {
        nominee_id_number: 'manage_nominee',
        manage_nominee: true,
      });
    } else if (id) {
      navigation.navigate(id);
    }
  };

  //Function to handle the need help button
  const _handleNeedHelp = () => {
    navigation.navigate('need-help');
  };

  const _onImageSelect = (uri: string) => {
    setProfileImage({ uri });
  };

  const _onImageClose = () => {};

  //Function to open the logout confirmation modal
  const _handleLogOut = () => {
    setShowLogoutModal(true);
  };

  //Function to confirm logout from the modal
  const _onConfirmLogout = () => {
    setShowLogoutModal(false);
    signOut();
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
          props?.hideLine != true && { borderBottomWidth: 1, borderBottomColor: 'white' },
        ]}
      >
        <View style={[Styles.row, Styles.alignItemsCenter]}>
          <Icon name={props.icon} size={CONSTANTS.Width16} color={COLORS.CYNDER} />
          <View style={[Styles.marginLeft8]}>
            <Text style={[Styles.rubikRegular, Styles.fontSize14, Styles.colorCynder]}>
              {props?.label ?? ''}
            </Text>
          </View>
        </View>

        {props.icon == 'app_lock' ? (
          <GradientSwitch value={isEnabled} onValueChange={setIsEnabled} />
        ) : props.icon == 'heart' ? (
          <View>
            <TouchableOpacity
              style={[
                Styles.paddingHorizontal16,
                Styles.alignItemsCenter,
                Styles.row,
                Styles.paddingVertical4,
                Styles.borderRadius16,
                { borderWidth: 1, borderColor: '#2E8E63' },
              ]}
            >
              <Icon name={'whats-up'} size={CONSTANTS.Width16} color={'#2E8E63'} />
              <View style={[Styles.marginLeft4]}>
                <Text
                  style={[
                    Styles.rubicRegualr,
                    { color: '#2E8E63' },
                    Styles.fontSize12,
                    Styles.lineHeight20,
                  ]}
                >
                  Invite
                </Text>
              </View>
            </TouchableOpacity>
          </View>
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
              <HeaderTab navigationEnabled={true} type={1} screen_name={''} icon={false} />
            </View>

            <View style={[Styles.paddingHorizontal16, Styles.center, Styles.marginTop8]}>
              <Image
                source={profileImage}
                style={[Styles.width160, Styles.height160, Styles.borderRadius90]}
              />

              <FileSelector
                docType="image"
                profile_image={true}
                title=""
                error={''}
                onSelect={_onImageSelect}
                onClose={_onImageClose}
              />
              {/* )} */}
              <View style={[Styles.marginTop8, Styles.center]}>
                <Text style={[Styles.rubikMedium, Styles.fontSize24, Styles.colorBlack]}>
                  Aarav Krykl
                </Text>

                <Text style={[Styles.rubikRegular, Styles.fontSize10, { color: '#666666' }]}>
                  Investing Since 2025
                </Text>
              </View>
            </View>

            <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize12,
                  Styles.colorCynder,
                  Styles.lineHeight16,
                ]}
              >
                Your Profile
              </Text>
              <View
                style={[
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderColor: 'white',
                    borderWidth: 1,
                  },
                  Styles.marginTop8,
                  Styles.padding8,
                  Styles.borderRadius16,
                ]}
              >
                <ProfileItem
                  label={'Profile Details'}
                  icon={'personal_icon'}
                  navigationId={'personal-details'}
                />
                {/* <ProfileItem label={'Nominee'} icon={'user-hexagon'} navigationId={'add-nominee'} /> */}
                <ProfileItem
                  label={'Banks & Mandate'}
                  icon={'mf-loan'}
                  navigationId={'bank-mandate'}
                />
                <ProfileItem
                  label={'App Settings'}
                  icon={'settings_icon'}
                  navigationId={'app-settings'}
                />
                <ProfileItem
                  label={'Leaderboard & Rewards'}
                  icon={'settings_icon'}
                  hideLine={true}
                  navigationId={'leaderboard'}
                />
              </View>

              <View style={Styles.marginTop16}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.colorCynder,
                    Styles.lineHeight16,
                  ]}
                >
                  Marketing Essentials
                </Text>
              </View>
              <View
                style={[
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderColor: 'white',
                    borderWidth: 1,
                  },
                  Styles.marginTop8,
                  Styles.padding8,
                  Styles.borderRadius16,
                ]}
              >
                <ProfileItem label={'Digital cards'} icon={'card'} navigationId={'digital-cards'} />
                <ProfileItem label={'Campaigns'} icon={'speaker'} navigationId={'campaigns'} />
                <ProfileItem
                  label={'Banners & Brochures'}
                  icon={'brochure'}
                  navigationId={'brochures'}
                />
                <ProfileItem
                  label={'NFO & Market Updates'}
                  icon={'notes'}
                  navigationId={'nfo'}
                  hideLine={true}
                />
              </View>

              <View style={Styles.marginTop16}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.colorCynder,
                    Styles.lineHeight16,
                  ]}
                >
                  More
                </Text>
              </View>
              <View
                style={[
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderColor: 'white',
                    borderWidth: 1,
                  },
                  Styles.marginTop8,
                  Styles.padding16,
                  Styles.borderRadius16,
                ]}
              >
                <ProfileItem label={'App lock (Fingerprint, Face ID)'} icon={'app_lock'} />
                <ProfileItem
                  label={'About Us'}
                  icon={'about_us'}
                  hideLine={true}
                  navigationId={'about-us'}
                />
              </View>
              <View style={[Styles.marginTop16, Styles.center]}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize10,
                    { color: '#666666' },
                    Styles.lineHeight16,
                  ]}
                >
                  aaravkrykl01@gmail.com
                </Text>
              </View>
              <View style={[Styles.center, Styles.marginTop4, { paddingBottom: 96 }]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.paddingHorizontal31,
                    Styles.paddingVertical4,
                    Styles.borderRadius16,
                    { borderWidth: 1, borderColor: '#666666' },
                  ]}
                  onPress={() => _handleLogOut()}
                >
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      { color: '#666666' },
                      Styles.fontSize12,
                      Styles.lineHeight20,
                    ]}
                  >
                    Logout
                  </Text>
                </TouchableOpacity>

                <View style={[Styles.marginTop4]}>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      { color: '#666666' },
                      Styles.fontSize12,
                      Styles.lineHeight20,
                    ]}
                  >
                    App Version 0.11.1.1
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Floating Need Help button — always visible */}
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _handleNeedHelp()}
            style={{
              position: 'absolute',
              bottom: 24,
              alignSelf: 'center',
              width: 120,
              height: 40,
              borderRadius: 40,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: COLORS.DARK_PRIMARY,
            }}
          >
            <Icon
              name="customer_call"
              size={CONSTANTS.Width16}
              color={COLORS.PURE_WHITE}
              style={[Styles.marginRight5]}
            />
            <Text
              style={[
                Styles.colorPureWhite,
                Styles.rubikSemibold,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.paddingTop2,
              ]}
            >
              Need Help
            </Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>

      {showLogoutModal && (
        <LogoutModal
          show={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          onConfirm={_onConfirmLogout}
        />
      )}
    </SafeAreaView>
  );
}

export default Profile;
