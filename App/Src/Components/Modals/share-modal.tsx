/*
 *   File :share-modal.jsx
 *   Author URI : https://evoqins.com
 *   Description : share modal
 *   Integrations : nil
 *   Version : v1.1
 */
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';
import React from 'react';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import { CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { _copyToClipboard } from '../../../Helper/functions';

const DATA = [
  {
    id: 1,
    name: 'WhatsAPP',
    image: Images.whatsapp,
  },
  {
    id: 2,
    name: 'Email',
    image: Images.mail,
  },
  {
    id: 3,
    name: 'Message',
    image: Images.message,
  },
];

// Define the type of data object
type ShareModalProps = {
  show: boolean;
  link: string;
  onClose: () => void;
};

const ShareModal: React.FC<ShareModalProps> = (props: ShareModalProps) => {
  // Function - handle close
  const _onClose = () => {
    props.onClose();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={props.show}
      onRequestClose={() => _onClose()}
    >
      <View style={[Styles.positionAbsolute]}>
        <BlurView
          style={[Styles.positionAbsolute, Styles.paddingBottom16]}
          blurType="light"
          blurAmount={1}
          reducedTransparencyFallbackColor="white"
        />
        <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.borderWidth2,
              Styles.borderColorWhite,
              Styles.fullWidth,
              Styles.borderTopLeftRadius12,
              Styles.borderTopRightRadius12,
              Styles.backgroundColorWhiteOpacity66,
              Styles.paddingHorizontal16,
              Styles.paddingTop8,
            ]}
          >
            <View
              style={[
                Styles.backgroundColorLightishSilver,
                Styles.Width72,
                Styles.height2,
                Styles.marginBottom16,
                Styles.alignSelfCenter,
              ]}
            />
            <Text
              style={[
                Styles.rubicMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorCynder,
                Styles.marginBottom24,
              ]}
            >
              Share with client
            </Text>
            <View style={[Styles.rowCenter, Styles.marginTop8]}>
              {DATA?.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.alignItemsCenter, Styles.width68, Styles.marginRight32]}
                  >
                    <Image
                      source={item?.image}
                      style={[Styles.Width44, Styles.height44, Styles.marginBottom10]}
                    />
                    <Text
                      style={[
                        Styles.rubicRegualr,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.marginBottom24,
                      ]}
                    >
                      {item?.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <View
              style={[
                Styles.height48,
                Styles.borderWidth1,
                Styles.borderColorGainsboro,
                Styles.borderRadius16,
                Styles.rowSpaceCenter,
                Styles.padding16,
                Styles.marginBottom20,
              ]}
            >
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                ]}
              >
                {props?.link}
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _copyToClipboard(props?.link)}
              >
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorPrimary,
                  ]}
                >
                  Copy link
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ShareModal;
