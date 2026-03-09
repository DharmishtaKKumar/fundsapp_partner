/* File : report.tsx
 * Description : report
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const REPORTS = [
  {
    id: 1,
    title: 'Capital Gain',
  },
  {
    id: 2,
    title: 'Holdings',
  },
  {
    id: 3,
    title: 'ELSS statement',
  },
  {
    id: 4,
    title: 'Transaction report',
  },
];

const Report: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the report detail
  const _handleDetail = (id: number) => {
    const report_info = REPORTS.filter((item) => item.id == id);
    navigation.navigate('report-detail', {
      report_data: report_info[0],
    });
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom12]}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={[Styles.marginRight8]}
              >
                <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
              </TouchableOpacity>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Reports
              </Text>
            </View>

            <FlatList
              data={REPORTS}
              keyExtractor={(item, index) => `radio-${index}`}
              //   horizontal={false}
              bounces={false}
              scrollEnabled={false}
              overScrollMode={'never'}
              contentContainerStyle={[Styles.flexOne]}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps={'always'}
              renderItem={({ item }) => {
                return (
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[
                      Styles.borderWidth1,
                      Styles.rowCenter,
                      Styles.spaceBetween,
                      Styles.borderColorWhite,
                      Styles.backgroundColorGreyOpacity10,
                      Styles.borderRadius16,
                      Styles.marginBottom8,
                      Styles.paddingHorizontal16,
                      Styles.paddingVertical20,
                    ]}
                    onPress={() => _handleDetail(item.id)}
                  >
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorCynder,
                      ]}
                    >
                      {item.title}
                    </Text>

                    <Icon
                      name={'arrow'}
                      size={CONSTANTS.Width16}
                      color={COLORS.IRONSIDE_GREY}
                      style={[Styles.transForm270]}
                    />
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Report;
