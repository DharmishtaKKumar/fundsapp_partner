/* File : investment-details.tsx
 * Description : Investment details screen for goal investments
 * Version : v1.0
 */

import React from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';

type InvestmentDetailsParams = {
  'investment-details': {
    goal: {
      id: number;
      image: any;
      name: string;
      investedValue: string;
      currentValue: string;
      xirrValue: string;
      isProfit: boolean;
    };
  };
};

type FundSummaryItem = {
  id: number;
  name: string;
  weightage: string;
  currentValue: string;
};

const INVESTMENT_SUMMARY: FundSummaryItem[] = [
  { id: 1, name: 'Nippon india', weightage: '25%', currentValue: '₹35,000' },
  { id: 2, name: 'Dixon Technologies Ltd.', weightage: '20%', currentValue: '₹21,000' },
  { id: 3, name: 'Tata Consultancy Services', weightage: '18%', currentValue: '₹15,120' },
  { id: 4, name: 'Infosys Ltd', weightage: '17%', currentValue: '₹11,694.3' },
  { id: 5, name: 'Reliance Industries Ltd.', weightage: '12%', currentValue: '₹6,853.884' },
  { id: 6, name: "Divi's Laboratories Ltd.", weightage: '8%', currentValue: '₹4,352.985' },
];

function InvestmentDetails(): React.JSX.Element {
  const navigation =
    useNavigation<StackNavigationProp<InvestmentDetailsParams, 'investment-details'>>();
  const route = useRoute<RouteProp<InvestmentDetailsParams, 'investment-details'>>();
  const goal = route.params?.goal;

  const _goBack = () => navigation.goBack();

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps="always"
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              {/* Header */}
              <View style={[Styles.rowCenter]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={Styles.marginRight8}
                >
                  <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
                </TouchableOpacity>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorCynder,
                  ]}
                >
                  Investment details
                </Text>
              </View>

              {/* Goal card */}
              <ImageBackground
                source={Images.blur_bg}
                style={[
                  Styles.marginTop16,
                  Styles.padding16,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.overFlow,
                ]}
                imageStyle={[Styles.borderRadius16] as any}
              >
                {/* Goal name row */}
                <View style={[Styles.rowCenter]}>
                  {goal?.image && (
                    <Image
                      source={goal.image}
                      resizeMode="contain"
                      style={[Styles.heightWidth24, Styles.marginRight8] as any}
                    />
                  )}
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                    ]}
                  >
                    {goal?.name ?? '—'}
                  </Text>
                </View>

                {/* Invested | Current | XIRR Value */}
                <View
                  style={[
                    Styles.marginTop12,
                    Styles.row,
                    Styles.spaceBetween,
                    Styles.padding12,
                    Styles.borderRadius12,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.backgroundColorGreyOpacity50,
                  ]}
                >
                  <View>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Invested
                    </Text>
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.marginTop4,
                      ]}
                    >
                      {goal?.investedValue ?? '—'}
                    </Text>
                  </View>
                  <View style={[Styles.alignItemsCenter]}>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Current
                    </Text>
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.marginTop4,
                      ]}
                    >
                      {goal?.currentValue ?? '—'}
                    </Text>
                  </View>
                  <View style={[Styles.alignItemsFlexEnd]}>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      XIRR Value
                    </Text>
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.marginTop4,
                        goal?.isProfit ? Styles.colorSeaGreen : Styles.colorLavaRed,
                      ]}
                    >
                      {goal?.xirrValue ?? '—'}
                    </Text>
                  </View>
                </View>
              </ImageBackground>

              {/* Investment Summary */}
              <Text
                style={[
                  Styles.rubikMedium,
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.marginTop24,
                ]}
              >
                Investment Summary
              </Text>

              {/* Table header */}
              <View
                style={[
                  Styles.row,
                  Styles.spaceBetween,
                  Styles.alignItemsCenter,
                  Styles.marginTop16,
                  Styles.paddingVertical12,
                  { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                ]}
              >
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.flexOne,
                  ]}
                >
                  Invested funds
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.textAlignCenter,
                    { width: 80 },
                  ]}
                >
                  Weightage
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.alignSelfFlexEnd,
                    Styles.textAlignRight,
                    { width: 100 },
                  ]}
                >
                  Current value
                </Text>
              </View>

              {/* Table rows */}
              <FlatList
                data={INVESTMENT_SUMMARY}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View
                    style={[
                      Styles.row,
                      Styles.spaceBetween,
                      Styles.alignItemsCenter,
                      Styles.paddingVertical12,
                      { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
                    ]}
                  >
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.flexOne,
                      ]}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.textAlignCenter,
                        { width: 80 },
                      ]}
                    >
                      {item.weightage}
                    </Text>
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.textAlignRight,
                        { width: 100 },
                      ]}
                    >
                      {item.currentValue}
                    </Text>
                  </View>
                )}
              />

              <View style={[Styles.marginBottom40]} />
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default InvestmentDetails;
