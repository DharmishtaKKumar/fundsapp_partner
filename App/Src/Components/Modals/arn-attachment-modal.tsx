/*
 *   File : arn-attachment-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : attachment options picker for ARN registration letter
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../Buttons';

export type AttachmentOption = 1 | 2; // 1=Capture, 2=Gallery

type ArnAttachmentModalProps = {
  show: boolean;
  onClose: () => void;
  onSelect: (option: AttachmentOption) => void;
};

type OptionDef = {
  id: AttachmentOption;
  label: string;
  icon: string;
};

const OPTIONS: OptionDef[] = [
  { id: 1, label: 'Capture ARN letter', icon: 'card' },
  { id: 2, label: 'Upload from gallery', icon: 'save-folder' },
];

const ArnAttachmentModal: React.FC<ArnAttachmentModalProps> = (props: ArnAttachmentModalProps) => {
  const [selected, setSelected] = useState<AttachmentOption | null>(null);

  // reset selection when the modal reopens
  useEffect(() => {
    if (props.show) {
      setSelected(null);
    }
  }, [props.show]);

  const _onClose = () => {
    props.onClose();
  };

  const _onConfirm = () => {
    if (selected == null) return;
    props.onSelect(selected);
  };

  const selectedLabel =
    selected != null ? OPTIONS.find((o) => o.id === selected)!.label : 'Continue';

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

            {/* header: title + close */}
            <View
              style={[
                Styles.row,
                Styles.spaceBetween,
                Styles.alignItemsCenter,
                Styles.marginBottom16,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikSemibold,
                  Styles.colorCynder,
                ]}
              >
                Attach ARN letter
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={_onClose}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              >
                <Icon name="close-circle" size={CONSTANTS.Width24} color={COLORS.CYNDER} />
              </TouchableOpacity>
            </View>

            {/* divider */}
            <View style={[Styles.height1, { backgroundColor: COLORS.DARK_GAINSBORO }]} />

            {/* options */}
            {OPTIONS.map((opt, _idx) => {
              const isSelected = selected === opt.id;
              return (
                <React.Fragment key={opt.id}>
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => setSelected(opt.id)}
                    style={[Styles.row, Styles.alignItemsCenter, Styles.paddingVertical16]}
                  >
                    <Icon name={opt.icon} size={CONSTANTS.Width24} color={COLORS.CYNDER} />
                    <Text
                      style={[
                        Styles.flexOne,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.marginLeft12,
                      ]}
                    >
                      {opt.label}
                    </Text>
                    <Icon
                      name={isSelected ? 'selected-circle' : 'unselected-radio'}
                      size={CONSTANTS.Width24}
                      color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.CYNDER}
                    />
                  </TouchableOpacity>
                  <View style={[Styles.height1, { backgroundColor: COLORS.DARK_GAINSBORO }]} />
                </React.Fragment>
              );
            })}

            {/* CTA */}
            <View style={[Styles.marginTop16]}>
              <PrimaryButton
                disabled={selected == null}
                is_both={false}
                is_regular={true}
                onPress={_onConfirm}
                label={selectedLabel}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ArnAttachmentModal;
