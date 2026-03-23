/* File :card-preview.tsx
 * Description : card-preview screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, StatusBar, ImageBackground, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Components/Buttons';
import { ShareModal } from '../../Components/Modals';

const CARD_IMAGES = [Images.card1, Images.card1];

const CardPreview: React.FC = () => {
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
          <View style={[Styles.padding16, Styles.marginBottom20]}>
            <HeaderTab
              navigationEnabled={true}
              type={2}
              screen_name={'Card Preview'}
              icon={false}
            />
          </View>

          <FlatList
            data={CARD_IMAGES}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={[Styles.paddingBottom50, Styles.marginTop16]}
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            renderItem={({ item }) => (
              <Image
                source={item}
                style={[Styles.width312, Styles.heigh521, { marginRight: scaleWidth(12) }]}
              />
            )}
          />
          <View style={[Styles.margin16]}>
            <PrimaryButton
              type={3}
              label="Share"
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

export default CardPreview;
