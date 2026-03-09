/* File : notification.tsx
 * Description : notification
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import {
  View,
  StatusBar,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  SectionList,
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

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const NOTIFICATION = [
  {
    id: 1,
    title: 'Today',
    list: [
      {
        id: 1,
        name: 'SIP Reminder',
        time: '20 Min ago',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.sip_remainder,
      },
      {
        id: 2,
        name: 'Goal Progress Update',
        time: '50 Min ago',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.goal_remainder,
      },
      {
        id: 3,
        name: 'SIP Reminder',
        time: '1 Hr ago',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.sip_remainder,
      },
    ],
  },
  {
    id: 2,
    title: 'This week',
    list: [
      {
        id: 1,
        name: 'SIP Reminder',
        time: '22 Jul 2025',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.sip_remainder,
      },
    ],
  },
  {
    id: 3,
    title: 'A long ago',
    list: [
      {
        id: 1,
        name: 'Goal Progress Update',
        time: '18 Jul 2025',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.sip_remainder,
      },
      {
        id: 2,
        name: 'SIP Reminder',
        time: '17 Jul 2025',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.goal_remainder,
      },
      {
        id: 3,
        name: 'SIP Reminder',
        time: '16 Jul 2025',
        content:
          'Your ₹10,000 SIP for Mirae Asset Emerging Bluechip Fund (Direct-Growth) is due on Feb 25, 2025. Ensure sufficient balance to avoid failure.',
        image: Images.sip_remainder,
      },
    ],
  },
];

const Notification: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        Styles.borderWidth1,
        Styles.borderColorWhite,
        Styles.backgroundColorGreyOpacity10,
        Styles.borderRadius16,
        Styles.marginBottom8,
        Styles.padding8,
      ]}
    >
      <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom8]}>
        <View style={[Styles.rowCenter]}>
          <Image source={item.image} style={[Styles.heightWidth32, Styles.marginRight8]} />

          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorCynder,
              Styles.rubikRegular,
            ]}
          >
            {item.name}{' '}
          </Text>
          <View
            style={[
              Styles.heightWidth6,
              Styles.borderRadius40,
              Styles.marginHorizontal4,
              Styles.backgroundColorGainsboro,
            ]}
          />
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorIronSideGrey,
            ]}
          >
            {' '}
            {item.time}
          </Text>
        </View>

        <Icon
          name={'arrow-left'}
          size={CONSTANTS.Width16}
          color={COLORS.PRIMARY_COLOR}
          style={[Styles.transForm180]}
        />
      </View>
      <Text
        style={[
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.rubikRegular,
          Styles.colorIronSideGrey,
        ]}
      >
        {item.content}
      </Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={[Styles.marginVertical8, Styles.paddingBottom8]}>
      <Text
        style={[Styles.fontSize12, Styles.lineHeight16, Styles.rubikRegular, Styles.colorCynder]}
      >
        {title}
      </Text>
    </View>
  );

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
                Notifications
              </Text>
            </View>

            <SectionList
              showsVerticalScrollIndicator={false}
              style={[Styles.marginBottom30]}
              sections={NOTIFICATION.map((section) => ({
                title: section.title,
                data: section.list,
              }))}
              keyExtractor={(item, index) => `${item.id}-${index}`}
              renderItem={renderItem}
              renderSectionHeader={renderSectionHeader}
              contentContainerStyle={[]}
              stickySectionHeadersEnabled={false}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Notification;
