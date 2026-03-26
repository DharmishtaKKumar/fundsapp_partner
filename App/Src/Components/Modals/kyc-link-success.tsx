/*
 *   File :kyc-link-success.tsx
 *   Author URI : https://evoqins.com
 *   Description : kyc link success modal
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
  onPress: () => void;
  onClose: () => void;
};

const KycLinkSuccessModal: React.FC<SuccessProps> = (props: SuccessProps) => {
  // Function - handle close
  const _onClose = () => {
    props.onClose();
  };

  // Function - on press
  const _handleOnPress = () => {
    props.onPress?.();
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
            ]}
          >
            <View style={[Styles.alignItemsCenter, Styles.marginBottom24]}>
              <View
                style={[
                  Styles.height2,
                  Styles.Width72,
                  Styles.backgroundColorLightSilver,
                  Styles.borderRadius12,
                  Styles.marginBottom32,
                ]}
              />
              <Image
                source={Images.success_badge}
                style={[Styles.height88, Styles.Width70, Styles.marginBottom24]}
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
                {props?.status == 'success'
                  ? 'KYC Link Sent Successfully'
                  : 'Unable to Generate KYC Link'}
              </Text>

              <Text
                style={[
                  Styles.colorCynder,
                  Styles.rubicRegualr,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.textAlignCenter,
                ]}
              >
                {props?.status == 'success'
                  ? 'You have successfully shared the digital KYC link with your client. They can now complete verification and start investing.'
                  : 'Something went wrong. Please check client details and try again.'}
              </Text>
            </View>

            <PrimaryButton label="Ok" is_regular={true} onPress={() => props?.onPress()} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default KycLinkSuccessModal;
