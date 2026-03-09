/*
 *   File : about-registration-modal.tsx
 *   Description : About Registration Process modal
 *   Version : v1.0
 */

import React from 'react';
import { View, Text, Modal } from 'react-native';
import { Styles } from '../../../Theme';
import { BlurView } from '@sbaiahmed1/react-native-blur';
import { PrimaryButton } from '../Buttons';

type AboutRegistrationModalProps = {
  show: boolean;
  onClose?: () => void;
};

const BULLET_POINTS = [
  "You'll need your ARN, EUIN, and GST details for registration.",
  'KYC verification will be completed via PAN/Aadhaar/DigiLocker integration.',
  'Ensure correct bank account details for e-mandate setup.',
  'After registration, you can access all partner tools and analytics.',
];

const AboutRegistrationModal: React.FC<AboutRegistrationModalProps> = (props) => {
  const _onClose = () => props.onClose?.();

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.flexOne]}>
        <View style={[Styles.positionAbsolute, Styles.fullWidth, Styles.fullHeight]}>
          <BlurView
            style={[Styles.positionAbsolute, Styles.fullWidth, Styles.fullHeight]}
            blurType="light"
            blurAmount={1}
            reducedTransparencyFallbackColor="white"
          />
        </View>
        <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.borderWidth2,
              Styles.borderColorWhite,
              Styles.fullWidth,
              Styles.borderTopLeftRadius32,
              Styles.borderTopRightRadius32,
              Styles.backgroundColorPureWhite,
            ]}
          >
            <View style={[Styles.padding16]}>
              <View
                style={[
                  Styles.alignSelfCenter,
                  Styles.height1,
                  Styles.backgroundColorGreyOpacity40,
                  Styles.Width72,
                  Styles.marginBottom8,
                ]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                About Registration Process
              </Text>
              <View style={[Styles.paddingTop16]}>
                {BULLET_POINTS.map((point, index) => (
                  <View key={index} style={[Styles.row, Styles.marginBottom8]}>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.marginRight8,
                      ]}
                    >
                      {'• '}
                    </Text>
                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      {point}
                    </Text>
                  </View>
                ))}
              </View>
              <View style={[Styles.marginTop24, Styles.paddingBottom16]}>
                <PrimaryButton
                  loading={false}
                  type={2}
                  disabled={false}
                  onPress={_onClose}
                  label="Understood"
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AboutRegistrationModal;
