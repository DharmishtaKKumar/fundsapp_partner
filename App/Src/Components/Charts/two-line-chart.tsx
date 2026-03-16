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

const grossChartData = [
  { value: 90 },
  { value: 110 },
  { value: 60 },
  { value: 20 },
  { value: 30 },
  { value: 55 },
];

const netChartData = [
  { value: 40 },
  { value: 40 },
  { value: 70 },
  { value: 35 },
  { value: 65 },
  { value: 95 },
];

const xAxisLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

const CHART_WIDTH = CONSTANTS.Width320;

const TwoLineChart: React.FC = () => {
  return (
    <View>
      {/* Chart */}
      <LineChart
        data={grossChartData}
        data2={netChartData}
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
        {xAxisLabels.map((label, index) => (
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
