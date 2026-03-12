/* File : tools.tsx
 * Description : tools tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';

const CALCULATORS = [
  {
    id: 1,
    icon: 'calculator',
    name: 'SIP Calculator',
  },
  {
    id: 2,
    icon: 'briefcase',
    name: 'Retirement Calculator',
  },
  {
    id: 3,
    icon: 'time',
    name: 'Portfolio Health Tracker',
  },
  {
    id: 4,
    icon: 'invoice',
    name: 'Investment Proposals',
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function Tools(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - handle calculators
  const _handleCalculators = (id: number) => {
    if (id == 1) {
      navigation.navigate('sip-calculator');
    } else if (id == 2) {
      navigation.navigate('retirement-calculator');
    } else if (id == 3) {
      navigation.navigate('health-tracker');
    } else {
      navigation.navigate('investment-proposal');
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne, Styles.paddingBottom50]}>
        <ImageBackground
          source={Images.bg}
          style={[Styles.fullWidth, Styles.fullHeight, Styles.padding16]}
        >
          <Text
            style={[
              Styles.fontSize16,
              Styles.lineHeight32,
              Styles.rubikRegular,
              Styles.colorCynder,
              Styles.marginBottom8,
            ]}
          >
            Tools
          </Text>
          <View>
            {CALCULATORS?.map((item, index) => {
              return (
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  key={index}
                  style={[
                    Styles.padding12,
                    Styles.backgroundColorWhiteOpacity43,
                    Styles.borderRadius8,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.rowCenter,
                    Styles.marginBottom8,
                  ]}
                  onPress={() => _handleCalculators(item?.id)}
                >
                  <View
                    style={[
                      Styles.Width44,
                      Styles.height46,
                      Styles.backgroundColorPureWhite,
                      Styles.borderRadius8,
                      Styles.borderWidth1,
                      Styles.borderColorPowderBlue,
                      Styles.center,
                      Styles.marginRight8,
                    ]}
                  >
                    <Icon name={item?.icon} color={COLORS.CHINESE_BLACK} size={CONSTANTS.Width24} />
                  </View>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikRegular,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    {item?.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
