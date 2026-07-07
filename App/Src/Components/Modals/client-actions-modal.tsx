/*
 *   File : client-actions-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : Bottom-sheet shown from client-details "more" menu
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.0
 */

import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Icon as IcoMoonIcon } from '../../../Navigator/router';

type ClientActionsModalProps = {
  show: boolean;
  onClose: () => void;
  onEditInvestorType: () => void;
  onArchiveClient: () => void;
};

const ClientActionsModal: React.FC<ClientActionsModalProps> = (props: ClientActionsModalProps) => {
  const _onClose = () => {
    props.onClose();
  };

  const _onEdit = () => {
    props.onEditInvestorType();
  };

  const _onArchive = () => {
    props.onArchiveClient();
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
                Actions
              </Text>

              {/* edit investor type */}
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={_onEdit}
                style={[Styles.rowCenter, Styles.marginTop16]}
              >
                <IcoMoonIcon name="edit" size={CONSTANTS.Width20} color={COLORS.CYNDER} />
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                    Styles.marginLeft12,
                  ]}
                >
                  Edit investor type
                </Text>
              </TouchableOpacity>

              {/* archive client */}
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={_onArchive}
                style={[Styles.rowCenter, Styles.marginTop16, Styles.paddingBottom16]}
              >
                <IcoMoonIcon name="delete-basket" size={CONSTANTS.Width20} color={COLORS.CYNDER} />
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                    Styles.marginLeft12,
                  ]}
                >
                  Archive client
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default ClientActionsModal;
