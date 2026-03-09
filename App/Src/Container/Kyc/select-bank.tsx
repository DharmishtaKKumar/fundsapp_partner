/* File :select-bank.tsx
 * Description :select-bank
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { _formatDate } from '../../../Helper/converter';
import { SearchInput } from '../../Components/TextInputs';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ACTIVE_BANKS = [
  {
    id: 1,
    name: 'Federal Bank',
    icon: Images.federal_icon,
  },
  {
    id: 2,
    name: 'State Bank of india',
    icon: Images.sbi_icon,
  },
  {
    id: 3,
    name: 'IDBI Bank',
    icon: Images.idbi,
  },
  {
    id: 4,
    name: 'ICICI Bank Limited',
    icon: Images.icici,
  },
  {
    id: 5,
    name: 'Axis Bank',
    icon: Images.axis_icon,
  },
  {
    id: 6,
    name: 'HSBC Bank',
    icon: Images.hsbc_icon,
  },
];

BANKS = [
  {
    id: 1,
    name: 'Eastern Metropolitan Banking Group',
  },
  {
    id: 2,
    name: 'Continental Allied Banking Corporation',
  },
  {
    id: 3,
    name: 'National Wealth Management & Finance Co.',
  },
  {
    id: 4,
    name: 'Pinnacle Heritage Capital Banking Ltd.',
  },
  {
    id: 5,
    name: 'First Continental Investment & Trust Co.',
  },
  {
    id: 6,
    name: 'United Sovereign Trust & Investment Bank',
  },
];
const SelectBank: React.FC = () => {
  const route = useRoute<RouteType>();

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [searchText, setSearchText] = useState<string>('');
  const [isBankMandate, setIsBankMandate] = useState<boolean>(route?.params?.bank_mandate);

  useEffect(() => {
    console.log('searchText', searchText.length);
  }, [searchText]);

  console.log('setIsBankMandate:', setIsBankMandate);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function to handle the search text from SearchInput
  const _handleSearch = (value: string) => {
    setSearchText(value);
  };

  //Function to handle the bank
  const _handleSelectBank = (id: number) => {
    const selected_bank = ACTIVE_BANKS.filter((item) => item.id == id);

    navigation.navigate('bank-details', {
      bank_detail: selected_bank[0],
      is_bank_mandate: isBankMandate,
    });
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter]}>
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
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Select bank
                </Text>
              </View>

              <View style={[Styles.marginBottom16, Styles.marginTop16]}>
                <SearchInput
                  type={3}
                  placeholder={'Search Bank'}
                  placeholderTextColor={'#B5B5B7'}
                  editable={true}
                  autoFocus={false}
                  onPressItem={_handleSearch}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Active Mandates
              </Text>

              <View style={[Styles.row, Styles.flexWrap, Styles.marginBottom16]}>
                {ACTIVE_BANKS.map((item, index) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      key={index}
                      style={[
                        Styles.borderWidth1,
                        Styles.borderRadius16,
                        Styles.borderColorWhite,
                        Styles.backgroundColorGreyOpacity10,
                        Styles.marginTop8,
                        Styles.paddingVertical12,
                        Styles.paddingHorizontal8,
                        Styles.rowCenter,
                        Styles.width160,
                        index % 2 === 0 && Styles.marginRight8,
                      ]}
                      onPress={() => _handleSelectBank(item.id)}
                    >
                      <Image
                        source={item.icon}
                        style={[Styles.heightWidth32, Styles.marginRight8]}
                      />

                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                          Styles.flexOne,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                All Banks
              </Text>

              <View style={[]}>
                {BANKS.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={[
                        Styles.rowCenter,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.borderRadius16,
                        Styles.backgroundColorGreyOpacity10,
                        Styles.marginTop8,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical12,
                      ]}
                    >
                      <Icon
                        name={'mf-loan'}
                        size={CONSTANTS.Width16}
                        style={[
                          Styles.padding8,
                          Styles.borderRadius8,
                          Styles.backgroundColorWhiteOpacity30,
                          Styles.marginRight8,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default SelectBank;
