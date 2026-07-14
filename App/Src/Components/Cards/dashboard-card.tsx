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
  Styles.marginRight12,
  Styles.overFlow,
  Styles.borderRadius16,
  Styles.flexOne,
  Styles.borderWidth4,
  Styles.borderColorWhite,
];

export type StatCardItemProps = {
  data?: any;
};

type DashboardCardProps = {
  statCards?: StatCardItemProps[][];
  data?: any;
};

export default function DashboardCard(props: DashboardCardProps): React.JSX.Element {
  const { data } = props;

  function StatCard({
    icon,
    label,
    value,
    suffix,
  }: {
    icon: string;
    label: string;
    value: string;
    suffix: string;
  }): React.JSX.Element {
    return (
      <ImageBackground source={Images.blur_bg} style={CARD_CONTAINER}>
        <View style={[Styles.row]}>
          <Icon name={icon} size={CONSTANTS.Width16} color={COLORS.PRIMARY_COLOR} />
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
        <View style={[Styles.rowCenter]}>
          <Text style={[Styles.rubikMedium, Styles.fontSize12, Styles.colorCynder]}>{value}</Text>

          {suffix != null && suffix !== '' && (
            <Text style={[Styles.rubikMedium, Styles.fontSize10, Styles.colorHookerGreen]}>
              {' '}
              {suffix}
            </Text>
          )}
        </View>
      </ImageBackground>
    );
  }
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
          style={[Styles.rubikMedium, Styles.fontSize16, Styles.lineHeight32, Styles.colorCynder]}
        >
          Overview
        </Text>
      </View>

      <View style={[Styles.row, Styles.spaceBetween]}>
        <StatCard
          icon={'aum_group'}
          label={'Total AUM csdnckdsn'}
          value={data?.total_aum_text}
          suffix={data?.aum_growth}
        />
        <StatCard icon={'flash'} label={'Clients'} value={data?.clients} />
      </View>
      <View style={[Styles.row, Styles.spaceBetween]}>
        <StatCard icon={'sip_book'} label={'SIP Book'} value={data?.sip_book_text} />
        <StatCard icon={'flash'} label={'Revenue'} value={data?.revenue_text} />
      </View>
    </ImageBackground>
  );
}
