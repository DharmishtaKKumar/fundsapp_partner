/* File : bar-chart.tsx
 * Description : bar chart index file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { memo } from 'react';
import { Text, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { Styles } from '../../../Theme';

type BarDatum = {
  data: {
    value: number;
    label?: string;
    frontColor?: string;
  }[];
  width?: number;
  bar_width?: number;
  type: number;
};

function BarAreaChart(props: BarDatum): React.JSX.Element {
  const barCount = props.data.length;
  const spacing = 16;
  const totalBarsWidth = barCount * props.bar_width + (barCount - 1) * spacing;
  const initialSpacing = (props.width - totalBarsWidth) / 2;

  const chartData = props.data.map((item) => ({
    ...item,
    topLabelComponent: () => (
      <Text
        style={[
          Styles.rubicMedium,
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorChineseBlack,
          Styles.marginBottom2,
        ]}
      >
        {item.value}%
      </Text>
    ),
  }));

  return (
    <View style={[Styles.alignItemsCenter]}>
      <BarChart
        data={props?.type == 2 ? chartData : props?.data}
        width={props.width}
        height={173}
        barWidth={props.bar_width}
        // spacing={spacing+20}
        disableScroll
        initialSpacing={initialSpacing}
        barBorderRadius={12}
        barBorderWidth={2}
        barBorderColor="#FFFFFF"
        hideRules
        hideYAxisText
        hideXAxisLabels
        xAxisThickness={0}
        yAxisThickness={0}
        xAxisLabelTextStyle={[
          Styles.fontSize10,
          Styles.lineHeight16,
          Styles.colorCynder,
          Styles.rubikRegular,
        ]}
        yAxisLabelTextStyle={[
          Styles.fontSize10,
          Styles.lineHeight16,
          Styles.colorCynder,
          Styles.rubikRegular,
        ]}
      />
    </View>
  );
}

export default memo(BarAreaChart);
