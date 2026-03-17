/* File : bar-chart.tsx
 * Description : bar chart index file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { CONSTANTS, Styles } from '../../../Theme';

type BarDatum = {
  data: {
    value: number;
    label?: string;
    frontColor?: string;
  }[];
  width?: number;
  bar_width?: number;
  type: number;
  data2: any;
  line_data: any;
  isLine: boolean;
};

function BarAreaChart(props: BarDatum): React.JSX.Element {
  const barCount = props?.data?.length;
  const spacing = 16;
  const totalBarsWidth = barCount * props?.bar_width + (barCount - 1) * spacing;
  const initialSpacing = (props?.width - totalBarsWidth) / 2;

  const chartData = props?.data?.map((item) => ({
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

  const CustomDot = () => {
    return (
      <View
        style={[
          Styles.height8,
          Styles.width8,
          Styles.borderRadius8,
          Styles.backgroundColorPureWhite,
          Styles.borderWidth2,
          Styles.borderColorHookerGreen,
          Styles.alignSelfCenter,
          Styles.marginBottom2,
        ]}
      />
    );
  };

  return (
    <View>
      {props?.isLine == true ? (
        <View style={[Styles.width320, Styles.alignSelfCenter, Styles.center]}>
          <BarChart
            data={props?.data2}
            width={300}
            barWidth={24}
            hideYAxisText
            hideRules
            xAxisThickness={0}
            yAxisThickness={0}
            endSpacing={0}
            initialSpacing={0}
            frontColor="#6976EB52"
            disableScroll
            barBorderRadius={4}
            lineData={props?.line_data}
            lineConfig={{
              thickness: 1,
              color: '#2E8E63',
              dataPointsColor: '#ffff',
              dataPointsRadius: CONSTANTS.Width3,
              customDataPoint: CustomDot,
            }}
            showLine
            xAxisLabelTextStyle={[
              Styles.rubicRegualr,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.colorGraniteGray,
            ]}
          />
        </View>
      ) : (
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
      )}
    </View>
  );
}

export default memo(BarAreaChart);
