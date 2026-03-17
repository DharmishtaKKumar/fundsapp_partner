/* File : two-line-chart.tsx
 * Description : two line chart index file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.2
 */

import React from 'react';
import { View, Text } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { CONSTANTS, Styles } from '../../../Theme';

type TwoLineChartProps = {
  data1?: any;
  data2?: any;
  xAxisLabels?: any;
  type?: number;
};

const CHART_WIDTH = CONSTANTS.Width320;

const TwoLineChart: React.FC<TwoLineChartProps> = (props: TwoLineChartProps) => {
  return (
    <View>
      {/* Chart */}
      <LineChart
        data={props?.data1}
        data2={props?.data2}
        width={CHART_WIDTH}
        height={180}
        spacing={55}
        initialSpacing={4}
        thickness={1}
        thickness2={1}
        color="#2F80ED"
        color2="#9CA3AF"
        curved={false}
        yAxisLabelWidth={0}
        hideXAxisText={true}
        hideYAxisText={true}
        showYAxisIndices={false}
        showXAxisIndices={false}
        dataPointsRadius={4}
        dataPointsColor="#FFFFFF"
        dataPointsColor2="#FFFFFF"
        yAxisThickness={0}
        xAxisThickness={0}
        noOfSections={4}
        rulesColor="#E5E7EB"
        rulesType="solid"
        showVerticalLines
        verticalLinesColor="#E5E7EB"
        verticalLinesThickness={1}
        disableScroll
      />

      {/* X-axis labels */}
      <View
        style={[
          Styles.rowSpaceCenter,
          Styles.width320,
          Styles.marginBottom20,
          Styles.paddingHorizontal16,
        ]}
      >
        {props?.xAxisLabels.map((label: any, index: number) => (
          <Text
            key={index}
            style={[
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.rubikRegular,
              Styles.colorGraniteGray,
            ]}
          >
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default TwoLineChart;
