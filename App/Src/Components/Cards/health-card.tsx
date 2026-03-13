/* File : dashboard-card.tsx
 * Description : dashboard card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { Image, Text, View } from 'react-native';
import { CONSTANTS, Styles } from '../../../Theme';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Images from '../../../Assets/Images';

type HealthCardProps = {
  score: HealthType;
};

type HealthType = 'Poor' | 'Average' | 'Good' | 'Excellent';

const SCORE_MAP = {
  Poor: 0.25,
  Average: 0.5,
  Good: 0.75,
  Excellent: 1,
};

export default function HealthCard(props: HealthCardProps): React.JSX.Element {
  const progress = SCORE_MAP[props.score];

  const size = 104;
  const center = size / 2;
  const radius = 44;
  const strokeWidth = 14;

  const circumference = 2 * Math.PI * radius;

  // 240° arc like design
  const arc = circumference * 0.65;

  const dashOffset = arc * (1 - progress);

  return (
    <View
      style={[
        Styles.height112,
        Styles.width328,
        Styles.backgroundColorWhiteOpacity43,
        Styles.borderRadius16,
        Styles.borderWidth1,
        Styles.borderColorWhite,
        Styles.paddingVertical20,
      ]}
    >
      <View style={[Styles.rowCenter]}>
        <View style={[Styles.marginLeft20, Styles.marginRight24, Styles.center]}>
          <Svg
            width={CONSTANTS.Width104}
            height={CONSTANTS.Width104}
            style={[Styles.marginBottomMinus14]}
          >
            <Defs>
              <LinearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <Stop offset="30%" stopColor="rgba(24,119,242,1)" />
                <Stop offset="100%" stopColor="rgba(175, 200, 234, 0)" />
              </LinearGradient>
            </Defs>
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke="#D7DBEB"
              strokeWidth={strokeWidth}
              strokeDasharray={`${arc} ${circumference}`}
              rotation="-205"
              origin={`${center},${center}`}
              fill="transparent"
              strokeLinecap="round"
            />

            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke="url(#progressGradient)"
              strokeWidth={strokeWidth}
              strokeDasharray={`${arc} ${circumference}`}
              strokeDashoffset={dashOffset}
              rotation="-205"
              origin={`${center},${center}`}
              fill="transparent"
              strokeLinecap="round"
            />
          </Svg>
          <View style={[Styles.position, Styles.alignItemsCenter, Styles.marginTop16]}>
            <Image source={Images.emoji} style={[Styles.heightWidth32, Styles.marginBottom4]} />
            <Image source={Images.blur_ellipse} style={[Styles.width36, Styles.height4]} />
          </View>
        </View>
        <View>
          <Text
            style={[
              Styles.rubicRegualr,
              Styles.fontSize12,
              Styles.lineHeight20,
              Styles.colorCynder,
            ]}
          >
            Health Score
          </Text>
          <Text
            style={[Styles.rubicMedium, Styles.fontSize16, Styles.lineHeight20, Styles.colorCynder]}
          >
            {props?.score}
          </Text>
        </View>
      </View>
    </View>
  );
}
