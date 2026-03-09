/* File : aum-chart.tsx
 * Description : AUM Growth chart card component
 * Version : v1.0
 */

import React from 'react';
import { View, Text, ImageBackground } from 'react-native';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import LineAreaChart from '../Charts/line-chart';
import { scaleWidth } from '../../../Helper/responsive';

export type AumChartDataItem = {
  value: number;
  yName: string;
  showLabel?: boolean;
};

type AumChartCardProps = {
  data: AumChartDataItem[];
};

export default function AumChartCard(props: AumChartCardProps): React.JSX.Element {
  const { data } = props;

  return (
    <View>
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
        <View style={[Styles.marginTop12]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorCynder,
            ]}
          >
            AUM Growth Trend
          </Text>

          <LineAreaChart
            data={data}
            lineColor="#1877F2"
            pointer_value_clr="#2E8E63"
            width={scaleWidth(280)}
            type={2}
          />
        </View>
      </ImageBackground>
      <View style={[Styles.marginHorizontal16]}>
        <View
          style={[
            Styles.marginTop16,
            Styles.padding16,
            Styles.borderRadius16,
            Styles.backgroundColorPureWhite,
          ]}
        >
          <Text
            style={[Styles.rubicLight, Styles.fontSize12, Styles.lineHeight16, Styles.colorCynder]}
          >
            Your AUM grew by{' '}
            <Text
              style={[
                Styles.rubikMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorCynder,
              ]}
            >
              ₹80L
            </Text>{' '}
            in July, driven by equity inflows.
          </Text>
        </View>
      </View>
    </View>
  );
}
