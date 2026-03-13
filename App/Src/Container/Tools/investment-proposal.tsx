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
import { FundCard } from '../../Components/Cards';
import Icon from '../../../Assets/icon';

const PERFORMANCE_DATA = [
  {
    id: 1,
    name: ' Balanced Growth Portfolio',
    returns_year: '5Y',
    returns: 17.1,
    achive_years: 9,
    risk: 'Medium',
    image: Images.investing,
  },
  {
    id: 2,
    name: ' Balanced Growth Portfolio',
    returns_year: '5Y',
    returns: 17.1,
    achive_years: 9,
    risk: 'Medium',
    image: Images.investing,
  },
  {
    id: 3,
    name: ' Balanced Growth Portfolio',
    returns_year: '5Y',
    returns: 17.1,
    achive_years: 9,
    risk: 'Medium',
    image: Images.investing,
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function InvestmentProposals(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Functions - handle details
  const _handleDetails = () => {
    navigation.navigate('basket-details', { type: 2 });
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
                Investment proposals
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
                  <View style={[Styles.marginBottom8]}>
                    <FundCard data={item} type={3} onPress={_handleDetails} />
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
