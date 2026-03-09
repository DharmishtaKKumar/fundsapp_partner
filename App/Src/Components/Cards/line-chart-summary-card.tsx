/* File : line-chart-summary-card.tsx
 * Description : Reusable line chart + summary card (e.g. AUM Growth, Revenue Summary)
 * Version : v1.0
 */

import React from 'react';
import { View, Text, ImageBackground } from 'react-native';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import LineAreaChart from '../Charts/line-chart';
import { scaleWidth } from '../../../Helper/responsive';

export type LineChartDataItem = {
  value: number;
  yName: string;
  showLabel?: boolean;
};

export type SummarySegment = {
  text: string;
  bold?: boolean;
};

type LineChartSummaryCardProps = {
  title: string;
  summarySegments: SummarySegment[];
  data: LineChartDataItem[];
};

export default function LineChartSummaryCard(
  props: LineChartSummaryCardProps
): React.JSX.Element {
  const { title, summarySegments, data } = props;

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
            {title}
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
            style={[
              Styles.rubicLight,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorCynder,
            ]}
          >
            {summarySegments.map((seg, i) =>
              seg.bold ? (
                <Text
                  key={i}
                  style={[
                    Styles.rubikMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                  ]}
                >
                  {seg.text}
                </Text>
              ) : (
                <Text key={i}>{seg.text}</Text>
              )
            )}
          </Text>
        </View>
      </View>
    </View>
  );
}
