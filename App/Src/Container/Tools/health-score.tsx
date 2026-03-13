/* File : health-score.tsx
 * Description : health score screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import {
  View,
  StatusBar,
  ImageBackground,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';

const PERFORMANCE_DATA = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    portfolio_value: '₹12.5L',
    health_score: 'Average',
    last_updated: '04 Aug 2025',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    portfolio_value: '₹12.5L',
    health_score: 'Average',
    last_updated: '04 Aug 2025',
  },
  {
    id: 3,
    name: 'Rajesh Kumar',
    portfolio_value: '₹12.5L',
    health_score: 'Average',
    last_updated: '04 Aug 2025',
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function HealthScore(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Functions - handle performance
  const _handleView = () => {
    navigation.navigate('score-details');
  };

  // INLINE component - details
  const Details = (props: any) => {
    return (
      <View style={[Styles.marginTop12, props?.end && Styles.alignItemsFlexEnd]}>
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorGraniteGray,
          ]}
        >
          {props?.label}
        </Text>
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorChineseBlack,
            Styles.marginTop6,
          ]}
        >
          {props?.text}
        </Text>
      </View>
    );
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
                Average health score
              </Text>
            </View>
            <FlatList
              data={PERFORMANCE_DATA}
              bounces={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              keyExtractor={(item, i) => `key-${i}`}
              renderItem={({ item }) => {
                return (
                  <View
                    style={[
                      Styles.padding8,
                      Styles.backgroundColorWhiteOpacity43,
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.borderRadius16,
                      Styles.marginBottom8,
                    ]}
                  >
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.padding12,
                        Styles.backgroundColorWhiteOpacity48,
                        Styles.borderRadius16,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.rowSpaceCenter,
                        Styles.marginBottom14,
                      ]}
                      onPress={_handleView}
                    >
                      <View style={[Styles.rowCenter]}>
                        <View
                          style={[
                            Styles.heightWidth24,
                            Styles.center,
                            Styles.borderRadius4,
                            Styles.borderColorSoftPeach,
                            Styles.borderWidth1,
                            Styles.marginRight8,
                          ]}
                        >
                          <Icon name="user" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width14} />
                        </View>
                        <Text
                          style={[
                            Styles.rubicRegualr,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorChineseBlack,
                          ]}
                        >
                          {item?.name}
                        </Text>
                      </View>
                      <Icon
                        name="arrow-right"
                        color={COLORS.PRIMARY_COLOR}
                        size={CONSTANTS.Width16}
                      />
                    </TouchableOpacity>
                    <View style={[Styles.rowSpaceCenter]}>
                      <Details label="Portfolio value" text={item?.portfolio_value} />
                      <Details label="Last updated" text={item?.last_updated} end={true} />
                    </View>

                    <Details label="Health score" text={item.health_score} />
                  </View>
                );
              }}
            />
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
