/* File :campain-details.tsx
 * Description : campaign-details screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, ImageBackground, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import { PrimaryButton } from '../../Components/Buttons';
import { ShareModal } from '../../Components/Modals';

const CampaignDetails: React.FC = () => {
  const [shareModal, setShareModal] = useState<boolean>(false);

  // Functions - handle share
  const _handleShare = () => {
    setShareModal(true);
  };

  // Functions - close share modal
  const _closeShareModal = () => {
    setShareModal(false);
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
              screen_name={'Campaign details'}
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
                  source={Images.investment}
                  style={[Styles.width108, Styles.height72]}
                  resizeMode="contain"
                />
              </View>
              <Text
                style={[
                  Styles.rubicMedium,
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                New Fund Launch
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                Invest in the ABC Equity Growth Fund today and make your money work smarter!
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                ✔️ Diversified portfolio
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                ✔️ Expert-managed
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                ✔️ Attractive returns
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                Click here to start investing now:
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.marginBottom4,
                ]}
              >
                👉 [https://fundsapp.in/nfo-launch]
              </Text>
            </View>
          </ScrollView>
          <View style={[Styles.margin16]}>
            <PrimaryButton
              type={3}
              label="Share with clients"
              disabled={false}
              loading={false}
              is_regular={true}
              onPress={_handleShare}
            />
          </View>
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

export default CampaignDetails;
