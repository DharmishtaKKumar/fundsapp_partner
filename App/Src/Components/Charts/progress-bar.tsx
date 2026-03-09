/* File : progress-bar.tsx
 * Description : Progress bar component with house thumbnail
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Styles, CONSTANTS } from '../../../Theme';
import Images from '../../../Assets/Images';

type ProgressBarProps = {
  percentage?: number; // 0-100
  width?: number; // Optional custom width, defaults to Width288
  height?: number; // Optional height for background track, defaults to 4
  backgroundColor?: string; // Background track color
  fillColor?: string; // Progress fill color
  borderRadius?: number; // Border radius
};

const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage = 0,
  width = CONSTANTS.Width288,
  height = CONSTANTS.Width4,
  backgroundColor,
  fillColor,
  borderRadius = CONSTANTS.Width16,
}) => {
  // Clamp percentage between 0 and 100
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  // Calculate progress width based on percentage
  const progressWidth = (width * clampedPercentage) / 100;

  return (
    <View style={[Styles.marginTop24]}>
      {/* Background track */}
      <View
        style={[
          styles.container,
          {
            width,
            height,
            backgroundColor: backgroundColor || undefined,
            borderRadius,
          },
          !backgroundColor && Styles.backgroundColorPattensBlue,
        ]}
      />

      {/* Progress indicator with thumbnail */}
      <View
        style={[
          Styles.rowCenter,
          Styles.position,
          { top: -CONSTANTS.Width21, width: progressWidth },
        ]}
      >
        {/* Filled progress bar */}
        <View
          style={[
            styles.fill,
            {
              height: CONSTANTS.Width8,
              backgroundColor: fillColor || undefined,
              borderRadius,
            },
            !fillColor && Styles.backgroundColorPrimary,
          ]}
        />

        {/* House thumbnail container */}
        <View
          style={[
            // Styles.Width55,
            // Styles.height46,
            Styles.borderRadius16,
            Styles.padding3,
            Styles.backgroundColorPrimaryColorOpacity90,
            Styles.marginLeftMinus25,
          ]}
        >
          <View
            style={[
              Styles.padding3,
              Styles.borderRadius16,
              { backgroundColor: '#1877F230' },
              Styles.marginTop4,
            ]}
          >
            <View
              style={[
                Styles.center,
                Styles.borderRadius16,
                Styles.height36,
                Styles.Width44,
                Styles.backgroundColorPrimary,
                Styles.center,
              ]}
            >
              <Image
                source={Images.house}
                resizeMode={'contain'}
                style={[Styles.height16, Styles.width20] as any}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  fill: {
    width: '100%',
  },
});

export default ProgressBar;
