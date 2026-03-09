/* File : switch-funds.tsx
 * Description : switch funds
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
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

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { SearchInput } from '../../Components/TextInputs';
import { WhyBasket } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

const FUNDS_LIST = [
  {
    image: Images.icici,
    name: 'ICICI Prudential Large Cap Fund Direct Growth',
    returns: 38.22,
    category: 'Equity',
    cap: 'Large Cap',
    returns_tenure: '3Y',
    increase_symbol: true,
    rating: 5,
  },
  {
    image: Images.icici,
    name: 'ICICI Prudential Mid Cap Fund Direct Growth',
    returns: 31.52,
    category: 'Equity',
    cap: 'Flexi Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 4,
  },
  {
    image: Images.icici,
    name: 'ICICI Prudential Mid Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Equity',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 5,
  },
  {
    image: Images.icici,
    name: 'ICICI Prudential Mid Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Equity',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 5,
  },

  {
    image: Images.icici,
    name: 'ICICI Prudential Mid Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Debt',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 3,
  },

  {
    image: Images.icici,
    name: 'ICICI Prudential Mid Cap Fund Direct Growth',
    returns: 14.43,
    category: 'Hybird',
    cap: 'Small Cap',
    returns_tenure: '1Y',
    increase_symbol: false,
    rating: 5,
  },

  {
    image: Images.icici,
    name: 'ICICI Large Cap Fund Direct Growth ',
    returns: 21.43,
    category: 'Debt',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 2,
  },
];

const SwitchFunds: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [searchText, setSearchText] = useState<string>('');
  const [howSwitchWorksStatus, setHowSwitchWorksStatus] = useState<boolean>(false);

  // Function to handle the search text from SearchInput
  const _handleSearch = (value: string) => {
    setSearchText(value);
  };

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Filter funds based on search text
  const filteredFunds = FUNDS_LIST.filter((fund) =>
    fund.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  //Function to handle the switch fund
  const _handleSwitchFundDetail = () => {
    navigation.navigate('switch-fund-detail');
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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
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
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Switch funds
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.paddingTop16,
                  Styles.borderColorCornFlowerBlue,
                  Styles.borderRadius20,
                ]}
              >
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.marginTop16,
                    Styles.spaceBetween,
                  ]}
                >
                  <View style={[Styles.rowCenter]}>
                    <Image
                      source={Images.icici}
                      style={[Styles.height32, Styles.width32, Styles.marginRight6]}
                    />
                    <Text
                      style={[
                        Styles.width234,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      ICICI Prudential Large cap fund direct growth
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    Styles.marginTop12,
                    Styles.rowCenter,
                    Styles.paddingHorizontal16,
                    Styles.spaceBetween,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight23,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Available for switch out
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹500.90
                  </Text>
                </View>

                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.paddingTop16,
                    Styles.paddingVertical2,
                    Styles.backgroundColorCornFlowerBlue,
                    Styles.borderBottomLeftRadius20,
                    Styles.borderBottomRightRadius20,
                  ]}
                  onPress={() => setHowSwitchWorksStatus(true)}
                >
                  <View style={[Styles.rowCenter, Styles.alignSelfCenter, Styles.paddingBottom4]}>
                    <Text
                      style={[
                        Styles.textAlignCenter,
                        Styles.fontSize10,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorPureWhite,
                        Styles.dottedUnderlineWhite,
                      ]}
                    >
                      How switch works?
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={[Styles.marginVertical16]}>
                <SearchInput
                  type={3}
                  placeholder={'Switch in to'}
                  placeholderTextColor={'#B5B5B7'}
                  editable={true}
                  autoFocus={false}
                  onPressItem={_handleSearch}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                All funds by fund house
              </Text>

              <FlatList
                data={filteredFunds}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                style={[Styles.marginTop16]}
                ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {
                  return (
                    <ImageBackground
                      source={Images.blur_bg}
                      style={[Styles.padding12]}
                      imageStyle={[
                        Styles.borderRadius16,
                        Styles.borderColorWhite,
                        Styles.borderWidth2,
                      ]}
                    >
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.spaceBetween, Styles.rowCenter]}
                        onPress={() => _handleSwitchFundDetail()}
                      >
                        <View style={[Styles.rowCenter, Styles.width236]}>
                          <Image
                            source={item?.image}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth32, Styles.marginRight8]}
                          />

                          <Text
                            style={[
                              Styles.rubikRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorCynder,
                              Styles.flexOne,
                            ]}
                            numberOfLines={2}
                          >
                            {item.name}
                          </Text>
                        </View>
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.rubikRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorCynder,
                              Styles.alignSelfFlexEnd,
                            ]}
                          >
                            {item.returns}%
                          </Text>
                          <Text
                            style={[
                              Styles.rubikRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorIronSideGrey,
                              Styles.alignSelfFlexEnd,
                            ]}
                          >
                            {item.returns_tenure} returns
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </ImageBackground>
                  );
                }}
                ListEmptyComponent={() => (
                  <View style={[Styles.alignItemsCenter, Styles.marginTop50]}>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      No funds found
                    </Text>
                  </View>
                )}
              />
            </View>
          </ScrollView>
        </ImageBackground>
      </View>

      {howSwitchWorksStatus && (
        <WhyBasket
          show={howSwitchWorksStatus}
          title={'How Switch Works?'}
          content={
            'Switching funds allows you to move investment from one mutual fund to another within the same fund house. Its a simple way to realign your portfolio without withdrawing money. The value is shifted based on the latest NAVs, and standard exit loads or taxes may apply.'
          }
          label={'Understood'}
          onClose={() => setHowSwitchWorksStatus(false)}
          onSubmit={() => setHowSwitchWorksStatus(false)}
        />
      )}
    </SafeAreaView>
  );
};

export default SwitchFunds;
