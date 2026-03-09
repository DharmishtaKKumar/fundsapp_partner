/* File : dashboard-card.tsx
 * Description : dashboard card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { View, Text, ImageBackground } from 'react-native';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';

const CARD_CONTAINER = [
  Styles.padding12,
  Styles.marginTop12,
  Styles.overFlow,
  Styles.borderRadius16,
  Styles.flexOne,
  Styles.borderWidth4,
  Styles.borderColorWhite,
];

export type StatCardItemProps = {
  icon: string;
  label: string;
  value: string;
  valueFontSize?: '14' | '16';
  suffix?: string;
};

function StatCard(props: StatCardItemProps): React.JSX.Element {
  const { icon, label, value, valueFontSize = '16', suffix } = props;
  const valueStyle = valueFontSize === '14' ? Styles.fontSize14 : Styles.fontSize16;
  return (
    <ImageBackground source={Images.blur_bg} style={CARD_CONTAINER}>
      <View style={[Styles.row]}>
        <Icon name={icon} size={CONSTANTS.Width20} color={COLORS.CYNDER} />
        <Text
          style={[
            Styles.rubikRegular,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorCynder,
            Styles.marginLeft8,
          ]}
        >
          {label}
        </Text>
      </View>
      <View>
        <Text style={[Styles.rubikMedium, valueStyle, Styles.colorCynder]}>
          {value}
          {suffix != null && suffix !== '' && (
            <Text style={[Styles.rubikMedium, Styles.fontSize10, Styles.colorHookerGreen]}>
              {' '}
              {suffix}
            </Text>
          )}
        </Text>
      </View>
    </ImageBackground>
  );
}

type DashboardCardProps = {
  statCards?: StatCardItemProps[][];
};

const DEFAULT_STAT_CARDS: StatCardItemProps[][] = [
  [
    { icon: 'flash', label: 'Total AUM', value: '₹12.4 Cr', suffix: '+4.5%' },
    { icon: 'portfolio', label: 'Clients', value: '328', valueFontSize: '14' },
  ],
  [
    { icon: 'flash', label: 'SIP Book', value: '₹28.6 L' },
    { icon: 'portfolio', label: 'Revenue', value: '₹12.4 Cr', suffix: '+4.5%' },
  ],
];

export default function DashboardCard(props: DashboardCardProps): React.JSX.Element {
  const { statCards = DEFAULT_STAT_CARDS } = props;

  return (
    <ImageBackground
      source={Images.blur_bg}
      style={[
        Styles.padding24,
        Styles.marginTop16,
        Styles.marginHorizontal16,
        Styles.borderRadius32,
        Styles.overFlow,
        Styles.borderWidth4,
        Styles.borderColorWhite,
      ]}
    >
      <View style={[Styles.rowCenter]}>
        <Text
          style={[
            Styles.rubikMedium,
            Styles.fontSize16,
            Styles.lineHeight32,
            Styles.colorCynder,
          ]}
        >
          Overview
        </Text>
      </View>
      {statCards.map((row, rowIndex) => (
        <View key={rowIndex} style={[Styles.row, Styles.spaceBetween]}>
          {row.map((item, itemIndex) => (
            <View
              key={item.label}
              style={[Styles.flexOne, itemIndex === 1 && Styles.marginLeft16]}
            >
              <StatCard {...item} />
            </View>
          ))}
        </View>
      ))}
    </ImageBackground>
  );
}
