/* File : performance-chart-card.tsx
 * Description : Reusable chart + summary card (e.g. Client Acquisition, SIP Book Performance)
 * Version : v1.0
 */

import React, { useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import { Styles, COLORS } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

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

const RANGE_OPTIONS = [
  { id: 1, name: 'This week' },
  { id: 2, name: 'This month' },
  { id: 3, name: 'This year' },
];

export default function PerformanceChartCard(props: PerformanceChartCardProps): React.JSX.Element {
  const { title, summarySegments, data = DEFAULT_BAR_DATA } = props;
  const [selectedRange, setSelectedRange] = useState<{ id: number; name: string }>(
    RANGE_OPTIONS[0],
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const _handleSelectRange = (item: { id: number; name: string }) => {
    setSelectedRange(item);
  };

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
          <View>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setIsOpen((prev) => !prev)}
              style={[
                Styles.rowSpaceCenter,
                Styles.paddingHorizontal12,
                Styles.paddingVertical8,
                Styles.borderRadius16,
                Styles.borderWidth3,
                Styles.borderColorWhite,
                { backgroundColor: COLORS.WHITE_OPACITY_48 },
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
                {selectedRange.name}
              </Text>
              <Icon
                name={'downward-two-arrow'}
                color={COLORS.PRIMARY_COLOR}
                size={(scaleWidth(10), scaleHeight(10))}
              />
            </TouchableOpacity>
            {isOpen && (
              <View
                style={[
                  Styles.borderRadius8,
                  Styles.borderWidth3,
                  Styles.borderColorWhite,
                  {
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 4,
                    minWidth: 120,
                    backgroundColor: COLORS.PURE_WHITE,
                    zIndex: 10,
                    elevation: 4,
                  },
                ]}
              >
                {RANGE_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    activeOpacity={0.8}
                    onPress={() => {
                      _handleSelectRange(option);
                      setIsOpen(false);
                    }}
                    style={[Styles.paddingHorizontal12, Styles.paddingVertical8]}
                  >
                    <Text
                      style={[
                        option.id === selectedRange.id ? Styles.rubikMedium : Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.colorCynder,
                      ]}
                    >
                      {option.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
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
            style={[Styles.rubicLight, Styles.fontSize12, Styles.lineHeight16, Styles.colorCynder]}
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
              ),
            )}
          </Text>
        </View>
      </View>
    </View>
  );
}
