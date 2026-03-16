/*
 *   File : tab-element.tsx
 *   Author URI : https://evoqins.com
 *   Description : bottom tab bar element
 *   Integrations : Null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { Icon } from '../router';

// icon data
const ICONS = ['home-fill', 'colored-clients', 'colored-goal', 'colored-tools', 'colored-reports'];

const UNSELECTED_ICONS = ['un-selected-home', 'clients', 'more', 'portfolio', 'reports'];

// labels data
const LABELS = ['Home', 'Clients', 'Products', 'Tools', 'Reports'];

// Define tab element props data object
type TabElementProps = {
  index: number;
  isFocused: boolean;
};

export default function TabElement(props: TabElementProps): React.JSX.Element {
  return (
    <View
      style={[
        Styles.Width72,
        Styles.center,
        Styles.marginTop18,
        { height: 76 },
        Styles.paddingTop4,
      ]}
    >
      <View
        style={[
          props.isFocused && Styles.backgroundColorPureWhite,
          Styles.center,
          Styles.height52,
          Styles.width52,
          Styles.borderRadius6,
        ]}
      >
        {/* icon */}
        <Icon
          name={props.isFocused ? ICONS[props.index] : UNSELECTED_ICONS[props.index]}
          size={CONSTANTS.Width24}
          color={props.isFocused ? COLORS.PRIMARY_COLOR : COLORS.CYNDER}
        />

        {/* name */}
        <View style={[Styles.marginTop2]}>
          <Text
            style={[
              Styles.rubicRegualr,
              Styles.fontSize12,
              Styles.lineHeight16,
              props.isFocused ? Styles.colorPrimary : Styles.colorCynder,
            ]}
          >
            {LABELS[props.index]}
          </Text>
        </View>
      </View>
    </View>
  );
}
