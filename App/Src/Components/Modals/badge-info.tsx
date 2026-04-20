/*
 *   File :badge-info.tsx
 *   Author URI : https://evoqins.com
 *   Description : badge info modal
 *   Integrations : nil
 *   Version : v1.1
 */
import { View, Text, Modal, Image } from 'react-native';
import React from 'react';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import Images from '../../../Assets/Images';
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../Buttons';

// Define the type of data object
type SuccessProps = {
  show: boolean;
  status: string;
  total_value: number;
  current_value: number;
  onPress: () => void;
  onClose: () => void;
};

const BadgeInfoModal: React.FC<SuccessProps> = (props: SuccessProps) => {
  // Calculate progress %
  const progressPercent = (35 / 50) * 100;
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
          style={[Styles.positionAbsolute]}
          blurType="light"
          blurAmount={0.1}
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
              Styles.backgroundColorWhiteOpacity70,
              Styles.paddingHorizontal16,
              Styles.paddingTop8,
              Styles.paddingBottom20,
            ]}
          >
            <View style={[Styles.alignItemsCenter]}>
              <View
                style={[
                  Styles.height2,
                  Styles.Width72,
                  Styles.backgroundColorLightSilver,
                  Styles.borderRadius12,
                  Styles.marginBottom20,
                ]}
              />
              <Image
                source={Images.aum}
                style={[Styles.height80, Styles.Width80, Styles.marginBottom16]}
                resizeMode="contain"
              />
              <Text
                style={[
                  Styles.colorCynder,
                  Styles.rubicMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.textAlignCenter,
                  Styles.marginBottom16,
                ]}
              >
                Client Builder
              </Text>
            </View>
            <Text
              style={[
                Styles.colorCynder,
                Styles.rubicRegualr,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.marginBottom8,
              ]}
            >
              Progress: 34 / 50 Clients
            </Text>
            <View
              style={[
                Styles.padding12,
                Styles.backgroundColorWhiteOpacity48,
                Styles.marginBottom12,
                Styles.borderRadius16,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.center,
              ]}
            >
              <View
                style={[
                  Styles.height4,
                  Styles.backgroundColorPattensBlue,
                  Styles.width288,
                  Styles.borderRadius16,
                  { position: 'relative' }, // important
                ]}
              >
                {/* Progress Fill */}
                <View
                  style={[
                    Styles.height8,
                    Styles.backgroundColorPrimary,
                    Styles.borderRadius16,
                    Styles.marginTopMinus2,
                    {
                      width: `${progressPercent}%`,
                    },
                  ]}
                />

                {/* Pointer */}
                <Image
                  source={Images.slider_pointer_oval}
                  style={[
                    Styles.width27,
                    Styles.height20,
                    {
                      position: 'absolute',
                      left: `${progressPercent}%`,
                      transform: [{ translateX: -13.5 }], // half of width (27/2)
                      top: -9, // adjust vertically
                    },
                  ]}
                />
              </View>
            </View>
            <Text
              style={[
                Styles.colorCynder,
                Styles.rubicRegualr,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.textAlignCenter,
                Styles.marginBottom24,
              ]}
            >
              Unlock at 50 Clients
            </Text>

            <PrimaryButton label="Ok" is_regular={true} onPress={_onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BadgeInfoModal;
