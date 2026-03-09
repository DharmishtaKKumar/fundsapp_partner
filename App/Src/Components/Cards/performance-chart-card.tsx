/* File : performance-chart-card.tsx
 * Description : Reusable chart + summary card (e.g. Client Acquisition, SIP Book Performance)
 * Version : v1.0
 */

import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';

export type BarDatum = {
  value: number;
  label: string;
  frontColor?: string;
};

export type SummarySegment = {
  text: string;
  bold?: boolean;
};

const DEFAULT_BAR_DATA: BarDatum[] = [
  { value: 8, label: 'Sun', frontColor: '#1877F2' },
  { value: 14, label: 'Mon', frontColor: '#1877F2' },
  { value: 22, label: 'Tue', frontColor: '#1877F2' },
  { value: 30, label: 'Wed', frontColor: '#1877F2' },
  { value: 42, label: 'Thu', frontColor: '#1877F2' },
  { value: 55, label: 'Fri', frontColor: '#1877F2' },
  { value: 58, label: 'Sat', frontColor: '#1877F2' },
];

type PerformanceChartCardProps = {
  title: string;
  summarySegments: SummarySegment[];
  data?: BarDatum[];
};

const CHART_WIDTH = scaleWidth(280);
const BAR_WIDTH = 28;

export default function PerformanceChartCard(
  props: PerformanceChartCardProps
): React.JSX.Element {
  const { title, summarySegments, data = DEFAULT_BAR_DATA } = props;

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
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorCynder,
            ]}
          >
            {title}
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              Styles.rowCenter,
              Styles.paddingHorizontal12,
              Styles.paddingVertical8,
              Styles.borderRadius8,
              Styles.borderWidth3,
              Styles.borderColorDarkGainsboro,
              Styles.backgroundColorLightSilver,
            ]}
          >
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize12,
                Styles.colorCynder,
                Styles.marginRight4,
              ]}
            >
              This week
            </Text>
            <Text style={[Styles.fontSize10, Styles.colorCynder]}>▼</Text>
          </TouchableOpacity>
        </View>

        <View style={[Styles.marginTop16, Styles.alignItemsCenter]}>
          <BarChart
            data={data}
            width={CHART_WIDTH}
            height={173}
            barWidth={BAR_WIDTH}
            initialSpacing={8}
            barBorderRadius={12}
            barBorderWidth={2}
            barBorderColor="#FFFFFF"
            hideRules
            hideYAxisText
            xAxisThickness={0}
            yAxisThickness={0}
            xAxisLabelTextStyle={[
              Styles.fontSize10,
              Styles.lineHeight16,
              Styles.colorIronSideGrey,
              Styles.rubikRegular,
            ]}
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
            Styles.borderWidth4,
            Styles.borderColorWhite,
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
