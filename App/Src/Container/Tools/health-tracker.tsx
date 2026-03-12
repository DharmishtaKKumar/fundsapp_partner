/* File : health-tracker.tsx
 * Description : health tracker screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';
import { BarAreaChart } from '../../Components/Charts';
import { PrimaryButton } from '../../Components/Buttons';

const BAR_GRAPH_DATA = [
  {
    value: 60,
    label: 'Excellent',
    frontColor: '#1877F28F',
  },
  {
    value: 20,
    label: 'Average',
    frontColor: '#0A9F838F',
  },
  {
    value: 20,
    label: 'Poor',
    frontColor: '#EBD4B88F',
  },
];

const PERFORMANCE_DATA = [
  {
    id: 1,
    name: 'Excellent',
    description: 'Well-balanced portfolios with proper asset allocation.',
    clients: 45,
  },
  {
    id: 2,
    name: 'Average',
    description: 'Portfolios slightly unbalanced. Review diversification or risk profile.',
    clients: 15,
  },
  {
    id: 3,
    name: 'Poor',
    description: 'High-risk portfolios with poor diversification. Immediate action required.',
    clients: 5,
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function HealthTracker(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Functions - handle performance
  const _handlePerformance = () => {
    navigation.navigate('health-score');
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne, Styles.backgroundColorBalticSea]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne, Styles.padding16]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View
              style={[
                Styles.justifyFlexStart,
                Styles.rowCenter,
                Styles.marginBottom16,
                Styles.paddingVertical6,
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={[Styles.marginRight8]}
              >
                <Icon
                  name={'arrow-right'}
                  size={CONSTANTS.Width16}
                  color={COLORS.BLACK}
                  style={[Styles.transForm180]}
                />
              </TouchableOpacity>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorChineseBlack,
                ]}
              >
                Portfolio health tracker
              </Text>
            </View>
            <View
              style={[
                Styles.paddingHorizontal16,
                Styles.paddingVertical24,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderRadius32,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.marginBottom80,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorChineseBlack,
                ]}
              >
                Overview
              </Text>
              <View style={[Styles.center, Styles.marginBottom24]}>
                <BarAreaChart
                  data={BAR_GRAPH_DATA}
                  width={270}
                  bar_width={53}
                  maxValue={100}
                  type={2}
                />
              </View>
              {PERFORMANCE_DATA?.map((item, index) => {
                return (
                  <View
                    key={index}
                    style={[
                      Styles.padding16,
                      Styles.backgroundColorWhiteOpacity43,
                      Styles.borderRadius16,
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.marginBottom8,
                    ]}
                  >
                    <View style={[Styles.rowSpaceCenter, Styles.marginBottom12]}>
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorChineseBlack,
                        ]}
                      >
                        {item?.name}
                        <Text style={[Styles.colorGraniteGray]}> ({item?.clients} clients)</Text>
                      </Text>

                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_handlePerformance}
                      >
                        <Text
                          style={[
                            Styles.rubicMedium,
                            Styles.fontSize12,
                            Styles.lineHeight18,
                            Styles.colorPrimary,
                            Styles.dottedUnderlinePrimary,
                          ]}
                        >
                          View
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={[
                        Styles.rubicRegualr,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorGraniteGray,
                      ]}
                    >
                      {item?.description}
                    </Text>
                  </View>
                );
              })}

              <PrimaryButton type={3} label="Download all reports" />
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
