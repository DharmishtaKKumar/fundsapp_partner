/* File : circle-chart.tsx
 * Description : circle chart index file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React from 'react';
import { View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { Styles } from '../../../Theme';

// Define props type
type CircleChartProps = {
  data: { value: number; color: string; text?: string }[];
  type: number;
};

const CircleChart: React.FC<CircleChartProps> = ({ data, type }) => {
  return (
    <View style={[Styles.flexOne, Styles.justifyCenter, Styles.alignItemsCenter]}>
      <PieChart
        data={data}
        strokeCap="round"
        isRound={true}
        donut
        textColor="#000"
        radius={type == 2 ? 60 : 50}
        innerRadius={type == 2 ? 35 : 30}
      />
    </View>
  );
};

export default CircleChart;
