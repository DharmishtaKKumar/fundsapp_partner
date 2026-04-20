/* File :nfo.tsx
 * Description : nfo screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import { ShareModal } from '../../Components/Modals';

const NFO_DATA = [
  {
    id: 1,
    name: 'New Equity Fund Launched ABC Growth Fund',
    image: Images.block,
    description: 'An opportunity to invest in diversified equity with attractive returns.',
    date: '22 Jul 2025',
  },
  {
    id: 2,
    name: 'New Equity Fund Launched ABC Growth Fund',
    image: Images.block,
    description: 'An opportunity to invest in diversified equity with attractive returns.',
    date: '22 Jul 2025',
  },
  {
    id: 3,
    name: 'Market Update: RBI Rate Decision',
    image: Images.bell,
    description: 'RBI cuts repo rate by 0.25%. Here’s what it means for you.',
    date: '22 Jul 2025',
  },
  {
    id: 4,
    name: 'New Equity Fund Launched ABC Growth Fund',
    image: Images.block,
    description: 'An opportunity to invest in diversified equity with attractive returns.',
    date: '22 Jul 2025',
  },
  {
    id: 5,
    name: 'Market Update: RBI Rate Decision',
    image: Images.bell,
    description: 'RBI cuts repo rate by 0.25%. Here’s what it means for you.',
    date: '22 Jul 2025',
  },
];

const NFO: React.FC = () => {
  const [shareModal, setShareModal] = useState<boolean>(false);

  // Functions - handle share
  const _handleShare = () => {
    setShareModal(true);
  };

  // Functions - close share modal
  const _closeShareModal = () => {
    setShareModal(false);
  };

  // INLINE component - nfo card
  const NFOCard = (props: any) => {
    return (
      <View
        style={[
          Styles.padding8,
          Styles.backgroundColorWhiteOpacity43,
          Styles.borderWidth1,
          Styles.borderColorWhite,
          Styles.borderRadius16,
        ]}
      >
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
          <View style={[Styles.rowCenter]}>
            <View
              style={[
                Styles.center,
                Styles.heightWidth32,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderRadius8,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.marginRight8,
              ]}
            >
              <Image
                source={props?.data?.image}
                style={[Styles.height20, Styles.width20]}
                resizeMode="contain"
              />
            </View>
            <Text
              style={[
                Styles.rubicRegualr,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorCynder,
                Styles.width156,
              ]}
            >
              {props?.data?.name}
            </Text>
          </View>
          <Text
            style={[
              Styles.rubicRegualr,
              Styles.fontSize10,
              Styles.lineHeight16,
              Styles.colorGraniteGray,
            ]}
          >
            {props?.data?.date}
          </Text>
        </View>
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorGraniteGray,
            Styles.marginBottom8,
          ]}
        >
          {props?.data?.description}
        </Text>
        <TouchableOpacity
          activeOpacity={CONSTANTS.activeOpacity}
          style={[Styles.alignSelfFlexEnd]}
          onPress={_handleShare}
        >
          <Text
            style={[
              Styles.rubicMedium,
              Styles.fontSize12,
              Styles.lineHeight18,
              Styles.colorPrimary,
              Styles.dottedUnderlinePrimary,
            ]}
          >
            Share
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <HeaderTab
              navigationEnabled={true}
              type={2}
              screen_name={'NFO & market updates'}
              icon={false}
            />
          </View>

          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            contentContainerStyle={[Styles.paddingBottom50]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <FlatList
              data={NFO_DATA}
              bounces={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              keyExtractor={(item, i) => `key-${i}`}
              contentContainerStyle={[Styles.marginTop8]}
              renderItem={({ item }) => {
                return (
                  <View style={[Styles.marginBottom8]}>
                    <NFOCard data={item} />
                  </View>
                );
              }}
            />
          </ScrollView>
        </ImageBackground>
      </View>
      {shareModal && (
        <ShareModal
          show={shareModal}
          link="https://fundsapp/healthscore/12345"
          onClose={_closeShareModal}
        />
      )}
    </SafeAreaView>
  );
};

export default NFO;
