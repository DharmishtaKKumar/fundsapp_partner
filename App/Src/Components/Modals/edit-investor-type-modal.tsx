/*
 *   File : edit-investor-type-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : Bottom-sheet for selecting an investor type
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.0
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../Buttons';

const INVESTOR_TYPES = [
  { id: 1, name: 'HNI' },
  { id: 2, name: 'Retail' },
  { id: 3, name: 'Corporate' },
  { id: 4, name: 'NRI' },
];

type EditInvestorTypeModalProps = {
  show: boolean;
  initialType?: number;
  onClose: () => void;
  onSave: (typeId: number) => void;
};

const EditInvestorTypeModal: React.FC<EditInvestorTypeModalProps> = (
  props: EditInvestorTypeModalProps,
) => {
  const [selected, setSelected] = useState<number>(props.initialType ?? 1);

  useEffect(() => {
    if (props.show) {
      setSelected(props.initialType ?? 1);
    }
  }, [props.show, props.initialType]);

  const _onClose = () => {
    props.onClose();
  };

  const _onSave = () => {
    props.onSave(selected);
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
                Edit investor type
              </Text>

              {/* subtitle */}
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                  Styles.marginTop8,
                ]}
              >
                Choose investor type
              </Text>

              {/* options */}
              <View style={[Styles.marginTop12]}>
                {INVESTOR_TYPES.map((item) => {
                  const isSelected = selected === item.id;
                  return (
                    <TouchableOpacity
                      key={`investor-type-${item.id}`}
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => setSelected(item.id)}
                      style={[Styles.rowCenter, Styles.marginTop12]}
                    >
                      <Icon
                        name={isSelected ? 'selected-circle' : 'unselected-radio'}
                        size={CONSTANTS.Width20}
                        color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                        style={[Styles.marginRight12]}
                      />
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* actions */}
              <View style={[Styles.marginTop24, Styles.paddingBottom16]}>
                <PrimaryButton
                  is_both={true}
                  disabled={false}
                  loading={false}
                  type={2}
                  is_regular={true}
                  secLabel={'Cancel'}
                  primaryLabel={'Save'}
                  label={'Save'}
                  onPressSec={_onClose}
                  onPress={_onSave}
                />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default EditInvestorTypeModal;
