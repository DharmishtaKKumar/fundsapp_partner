/*
 *   File : archive-client-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : Archive client confirmation modal
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.0
 */

import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { Styles } from '../../../Theme';
import { PrimaryButton } from '../Buttons';

type ArchiveClientModalProps = {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const ArchiveClientModal: React.FC<ArchiveClientModalProps> = (props: ArchiveClientModalProps) => {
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
      <TouchableOpacity
        activeOpacity={1}
        onPress={_onClose}
        style={[Styles.flexOne, Styles.justifyFlexEnd]}
      >
        <View style={[Styles.positionAbsolute]}>
          <BlurView
            style={[Styles.positionAbsolute]}
            blurType="light"
            blurAmount={1}
            reducedTransparencyFallbackColor="white"
          />
        </View>

        <TouchableOpacity activeOpacity={1}>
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
                Archive client?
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
                Are you sure you want to archive this client? They will be hidden from your active
                list but you can unarchive anytime
              </Text>

              {/* actions */}
              <View style={[Styles.marginTop24, Styles.paddingBottom16]}>
                <PrimaryButton
                  is_both={true}
                  disabled={false}
                  loading={false}
                  type={2}
                  is_regular={true}
                  secLabel={'Cancel'}
                  primaryLabel={'Archive'}
                  label={'Archive'}
                  onPressSec={_onClose}
                  onPress={_onConfirm}
                />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default ArchiveClientModal;
