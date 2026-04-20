/* File :brochures.tsx
 * Description : brochures screen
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
import { HeaderTab, Tabs } from '../../Components/Tabs';
import { ShareModal } from '../../Components/Modals';
import Toast from 'react-native-toast-message';

const TABS = [
  {
    id: 1,
    name: 'Brochures',
  },
  {
    id: 2,
    name: 'Banners',
  },
  {
    id: 3,
    name: 'Posts',
  },
];

const DATA = [
  {
    id: 1,
    name: 'NFO launch brochure',
    image: Images.investment,
  },
  {
    id: 2,
    name: 'Market insights',
    image: Images.investment,
  },
  {
    id: 3,
    name: 'New product brochure',
    image: Images.investment,
  },
  {
    id: 4,
    name: 'Market insights',
    image: Images.investment,
  },
];

const Brochures: React.FC = () => {
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [shareModal, setShareModal] = useState<boolean>(false);

  // Function - handle tab select
  const _handleTabs = (id: number) => {
    setSelectedTabId(id);
  };

  // Functions - handle share
  const _handleShare = () => {
    setShareModal(true);
  };

  // Functions - close share modal
  const _closeShareModal = () => {
    setShareModal(false);
  };

  // Function - handleDownload
  const _handleDownload = () => {
    Toast.show({ type: 'success', text1: 'Downloaded successfully' });
  };

  // INLINE component - campaig card
  const CampaignCard = (props: any) => {
    return (
      <View
        style={[
          Styles.width328,
          Styles.padding6,
          Styles.backgroundColorWhiteOpacity43,
          Styles.borderRadius12,
          Styles.borderWidth1,
          Styles.borderColorWhite,
        ]}
      >
        <View>
          <View
            style={[
              Styles.center,
              Styles.height83,
              Styles.backgroundColorMintGreen,
              Styles.borderRadius12,
              Styles.marginBottom8,
            ]}
          >
            <Image
              source={props?.data?.image}
              style={[Styles.width108, Styles.height72]}
              resizeMode="contain"
            />
          </View>
          <Text
            style={[Styles.rubicMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorCynder]}
          >
            {props?.data?.name}
          </Text>
          <View style={[Styles.rowCenter, Styles.alignSelfFlexEnd]}>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[Styles.marginRight16]}
              onPress={_handleDownload}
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
                Download
              </Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={_handleShare}>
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
        </View>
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
              screen_name={'Marketing materials'}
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
            <Tabs type={4} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
            <FlatList
              data={DATA}
              bounces={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              keyExtractor={(item, i) => `key-${i}`}
              contentContainerStyle={[Styles.marginTop24]}
              renderItem={({ item }) => {
                return (
                  <View style={[Styles.marginBottom8]}>
                    <CampaignCard data={item} />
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

export default Brochures;
