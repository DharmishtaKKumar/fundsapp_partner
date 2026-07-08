/*
 *   File : logout-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : logout confirmation modal
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Modal } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { Styles } from '../../../Theme';
import { PrimaryButton } from '../Buttons';

type LogoutModalProps = {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const LogoutModal: React.FC<LogoutModalProps> = (props: LogoutModalProps) => {
  const _onClose = () => {
    props.onClose();
  };

  const _onConfirm = () => {
    props.onConfirm();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.positionAbsolute]}>
        <BlurView
          style={[Styles.positionAbsolute]}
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
            {/* drag handle */}
            <View
              style={[
                Styles.alignSelfCenter,
                Styles.height4,
                Styles.Width44,
                Styles.borderRadius4,
                Styles.backgroundColorGreyOpacity40,
                Styles.marginBottom16,
              ]}
            />

            {/* title */}
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubikSemibold,
                Styles.colorCynder,
              ]}
            >
              Are you sure you want to log out?
            </Text>

            {/* message */}
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
                Styles.marginTop8,
              ]}
            >
              Logging out will end your session. You will need to sign in again to view your
              investments and goals.
            </Text>

            {/* actions */}
            <View style={[Styles.marginTop24, Styles.paddingBottom16]}>
              <PrimaryButton
                is_both={true}
                disabled={false}
                loading={false}
                type={2}
                is_regular={true}
                secLabel={'Back'}
                primaryLabel={'Log out'}
                label={'Log out'}
                onPressSec={_onClose}
                onPress={_onConfirm}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutModal;
