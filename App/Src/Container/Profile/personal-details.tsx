/* File :personal-details.tsx
 * Description : personal detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { EditProfileDetails } from '../../Components/Modals';

function Profile(): React.JSX.Element {
  const scrollRef = useRef<ScrollView>(null);

  const [profileImage] = useState(Images.profile_picture);

  const [editedEmail, setEditedEmail] = useState<string>('');
  const [editedPhoneNumber, setEditedPhoneNumber] = useState<string>('');
  const [editedMartialStatus, setEditedMartialStatus] = useState<string>('');
  const [editType, setEditType] = useState<string>('');
  const [editProfileModalStatus, setEditProfileModalStatus] = useState<boolean>(false);

  const _handleNavigation = (type: string) => {
    setEditType(type);
    setEditProfileModalStatus(true);
  };

  const _changeProfileImage = () => {
    Alert.alert('COMMING SOON');
  };

  const _handleModalPrimary = (data: string) => {
    setEditProfileModalStatus(false);
    if (editType == 'email') {
      setEditedEmail(data);
    } else if (editType == 'mobile_number') {
      setEditedPhoneNumber(data);
    } else if (editType == 'martial_status') {
      setEditedMartialStatus(data);
    }
  };

  const ProfileItem = (props: any) => {
    return (
      <View
        style={[
          Styles.row,
          Styles.spaceBetween,
          Styles.alignItemsCenter,
          Styles.paddingVertical6,
          { borderBottomWidth: 1, borderBottomColor: 'white' },
        ]}
      >
        <View>
          <Text style={[Styles.rubikRegular, Styles.fontSize12, { color: '#666666' }]}>
            {props?.title ?? ''}
          </Text>
          <View style={[Styles.marginTop8]}>
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize16,
                Styles.colorCynder,
                Styles.lineHeight28,
              ]}
            >
              {props?.label ?? ''}
            </Text>
          </View>
        </View>

        {props?.isEdit && (
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _handleNavigation(props.item)}
          >
            <Icon name={'edit-without-line'} size={CONSTANTS.Width16} color={COLORS.CYNDER} />
          </TouchableOpacity>
        )}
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
                screen_name={'Personal Details'}
                icon={false}
              />
            </View>

            <View style={[Styles.paddingHorizontal16, Styles.center, Styles.marginTop8]}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => _changeProfileImage()}>
                <ImageBackground
                  source={profileImage}
                  style={[
                    { width: 168, height: 168 },
                    Styles.justifyFlexEnd,
                    Styles.alignItemsCenter,
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      {
                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        width: 90,
                        borderWidth: 1,
                        borderColor: 'white',
                        marginBottom: -10,
                      },
                      Styles.center,
                      Styles.borderRadius100,
                      Styles.paddingVertical4,
                      Styles.paddingHorizontal12,
                    ]}
                    onPress={() => _changeProfileImage()}
                  >
                    <Text style={[Styles.rubikRegular, Styles.fontSize14, Styles.colorCynder]}>
                      Change
                    </Text>
                  </TouchableOpacity>
                </ImageBackground>
              </TouchableOpacity>
            </View>

            <View style={[Styles.paddingHorizontal16, Styles.marginTop24, Styles.paddingBottom100]}>
              <ProfileItem label={'Aarav Krykl'} title={'Full Name (as on PAN)'} />
              <ProfileItem label={'25/11/1994'} title={'Date of Birth'} />
              <ProfileItem
                label={editedPhoneNumber == '' ? '9898981110' : editedPhoneNumber}
                title={'Mobile Number'}
                isEdit={true}
                item={'mobile_number'}
              />
              <ProfileItem
                label={editedEmail == '' ? 'a*****@gmail.com' : editedEmail}
                title={'Email'}
                isEdit={true}
                item={'email'}
              />
              <ProfileItem label={'*****23D'} title={'PAN Number'} />
              <ProfileItem label={'ARN-123456'} title={'ARN Number'} />
              <ProfileItem label={'E1234'} title={'EUIN'} />
              <ProfileItem label={'27ABCDE1234F1Z5'} title={'GST Number'} />
              <ProfileItem label={'Male'} title={'Gender'} />
              <ProfileItem
                label={editedMartialStatus == '' ? 'Single' : editedMartialStatus}
                title={'Marital Status'}
                isEdit={true}
                item={'martial_status'}
              />
            </View>
          </ScrollView>
        </ImageBackground>
      </View>

      {editProfileModalStatus && (
        <EditProfileDetails
          show={editProfileModalStatus}
          type={editType}
          onClose={() => setEditProfileModalStatus(false)}
          onSubmit={(data) => _handleModalPrimary(data)}
        />
      )}
    </SafeAreaView>
  );
}

export default Profile;
