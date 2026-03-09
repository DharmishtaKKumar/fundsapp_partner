/* File : search-funds.tsx
 * Description : search fund screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { SearchInput } from '../../Components/TextInputs';
import { FundFiltersModal } from '../../Components/Modals';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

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
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    returns: 31.52,
    category: 'Equity',
    cap: 'Flexi Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 4,
  },
  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Equity',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 5,
  },
  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Equity',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 5,
  },

  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 24.43,
    category: 'Debt',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 3,
  },

  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 14.43,
    category: 'Hybird',
    cap: 'Small Cap',
    returns_tenure: '1Y',
    increase_symbol: false,
    rating: 5,
  },

  {
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    returns: 21.43,
    category: 'Debt',
    cap: 'Small Cap',
    returns_tenure: '3Y',
    increase_symbol: false,
    rating: 2,
  },
];

FUND_FILTERS = [
  {
    id: 1,
    key: 'sort',
    title: 'Sort by',
    filters: [
      {
        id: 1,
        name: 'Popularity',
      },
      {
        id: 2,
        name: 'Ratings- High to Low',
      },
      {
        id: 3,
        name: '3Y Returns - High to Low',
      },
      {
        id: 4,
        name: '3Y Returns - Low to High',
      },
    ],
  },
  {
    id: 2,
    key: 'category',
    title: 'Categories',
    filters: [
      {
        id: 1,
        name: 'Equity',
        equity_types: [
          {
            id: 1,
            name: 'Large Cap',
          },
          {
            id: 2,
            name: 'Mid Cap',
          },
          {
            id: 3,
            name: 'Tech',
          },
          {
            id: 4,
            name: 'Infra',
          },
        ],
      },
      {
        id: 2,
        name: 'Debt',
        debt_type: [
          {
            id: 1,
            name: 'Large Cap',
          },
        ],
      },
      {
        id: 3,
        name: 'Hybrid',
        hybird_type: [
          {
            id: 1,
            name: 'Infra',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    key: 'risk',
    title: 'Risk',
    filters: [
      {
        id: 1,
        name: 'Low',
      },
      {
        id: 2,
        name: 'Balanced',
      },
      {
        id: 3,
        name: 'Aggressive',
      },
      {
        id: 4,
        name: 'Very Aggressive',
      },
    ],
  },
  {
    id: 4,
    key: 'amc',
    title: 'AMC',
    filters: [
      {
        id: 1,
        name: 'Popularity',
      },
      {
        id: 2,
        name: '360 One Mutual Fund',
      },
      {
        id: 3,
        name: 'HDFC Mutual Fund',
      },
      {
        id: 4,
        name: 'Bank of India Mutual Fund',
      },
      {
        id: 5,
        name: 'Bandhan Mutual Fund',
      },

      {
        id: 6,
        name: 'Bajaj Finserv Mutual Fund',
      },
    ],
  },
];

type RootStackParamList = {
  list: undefined;
  'fund-details': { id: number };
  'search-fund': undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function SearchFund(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [searchText, setSearchText] = useState<string>('');
  const [fundFilterModalStatus, setFundFilterModalStatus] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState(null);

  useEffect(() => {
    console.log('searchText', searchText.length);
  }, [searchText]);

  // Function to handle the search text from SearchInput
  const _handleSearch = (value: string) => {
    setSearchText(value);
  };

  // Filter funds based on search text
  const filteredFunds = FUNDS_LIST.filter((fund) =>
    fund.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  //Function to handle the primary modal button
  const _handleModalPrimary = (filters: SelectedFilters) => {
    console.log('Applied Filters:', filters);
    setAppliedFilters(filters);
    setFundFilterModalStatus(false);
  };

  //Function to handle the fund filter
  const _handleFundFilter = () => {
    setFundFilterModalStatus(true);
  };

  const _handleFund = (id: number) => {
    navigation.navigate('fund-details', { id });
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
              <SearchInput
                type={1}
                placeholder={'Search Here “Large Cap Funds'}
                placeholderTextColor={'#B5B5B7'}
                editable={true}
                autoFocus={false}
                onPressItem={_handleSearch}
                onSubmit={_handleModalPrimary}
                onPressFilter={() => _handleFundFilter()}
              />

              {searchText.length == 0 ? (
                <View style={[Styles.marginVertical16]}>
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.flexOne,
                    ]}
                  >
                    Top 5 Funds
                  </Text>
                </View>
              ) : (
                <View style={[Styles.marginBottom16]} />
              )}

              <FlatList
                data={filteredFunds}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => _handleFund(item.id)}
                    >
                      <ImageBackground
                        source={Images.blur_bg}
                        style={[Styles.padding12]}
                        imageStyle={[
                          Styles.borderRadius16,
                          Styles.borderColorWhite,
                          Styles.borderWidth2,
                        ]}
                      >
                        <View style={[Styles.spaceBetween, Styles.rowCenter]}>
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
                        </View>
                      </ImageBackground>
                    </TouchableOpacity>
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
      {fundFilterModalStatus && (
        <FundFiltersModal
          show={fundFilterModalStatus}
          filters={FUND_FILTERS}
          selectedFilters={appliedFilters}
          onClose={() => setFundFilterModalStatus(false)}
          onSubmit={_handleModalPrimary}
        />
      )}
    </SafeAreaView>
  );
}
