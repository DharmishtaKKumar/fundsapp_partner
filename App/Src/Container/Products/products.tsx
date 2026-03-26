/* File : products.tsx
 * Description : products tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, StatusBar, ImageBackground, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { Tabs } from '../../Components/Tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { SearchInput } from '../../Components/TextInputs';
import { FundCard } from '../../Components/Cards';
import { ScreenLoader } from '../../Components/Other';
import { FundFiltersModal } from '../../Components/Modals';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const TABS = [
  {
    id: 1,
    name: 'MF',
  },
  {
    id: 2,
    name: 'NFO',
  },
  {
    id: 3,
    name: 'Model portfolios',
  },
];

const MF_DATA = [
  {
    id: 1,
    ai_choice: true,
    image: Images.icici,
    name: 'ICICI Prudential Large Cap Fund Direct Growth',
    category: 'Equity',
    cap: 'Large Cap',
    rating: 5,
    returns: 38.27,
    returns_tenure: '3Y',
  },
  {
    id: 2,
    ai_choice: false,
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    category: 'Equity',
    cap: 'Large Cap',
    rating: 5,
    returns: 38.27,
    returns_tenure: '3Y',
  },
  {
    id: 3,
    ai_choice: false,
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    category: 'Equity',
    cap: 'Large Cap',
    rating: 5,
    returns: 38.27,
    returns_tenure: '3Y',
  },
  {
    id: 4,
    ai_choice: false,
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    category: 'Equity',
    cap: 'Large Cap',
    rating: 5,
    returns: 38.27,
    returns_tenure: '3Y',
  },
  {
    id: 5,
    ai_choice: false,
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    category: 'Equity',
    cap: 'Large Cap',
    rating: 5,
    returns: 38.27,
    returns_tenure: '3Y',
  },
];

const NFO = [
  {
    id: 1,
    image: Images.icici,
    name: 'Kotak Active Momentum Fund Direct Growth',
    launch_date: '29 Jul 2025',
    closing_date: '12 Aug 2025',
  },
  {
    id: 2,
    image: Images.bandhan,
    name: 'Aditya Birla Sun Life BSE 500 Momentum 50 Index Fund Direct Growth',
    launch_date: '29 Jul 2025',
    closing_date: '12 Aug 2025',
  },
  {
    id: 3,
    image: Images.parag,
    name: 'Motilal Oswal Sepcial Opportunities Fundh',
    launch_date: '29 Jul 2025',
    closing_date: '12 Aug 2025',
  },
  {
    id: 4,
    image: Images.bandhan,
    name: '360 ONE Multi Asset Allocation Fund Direct Growth',
    launch_date: '29 Jul 2025',
    closing_date: '12 Aug 2025',
  },
  {
    id: 5,
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    launch_date: '29 Jul 2025',
    closing_date: '12 Aug 2025',
  },
];

const MODEL_PORTFOLIO = [
  {
    id: 1,
    image: Images.investing,
    name: 'Balanced Investing',
    risk: 'Medium',
    return_year: '5Y',
    returns: 17.1,
    years: '9',
  },
  {
    id: 2,
    image: Images.investing,
    name: 'Balanced Investing',
    risk: 'Medium',
    return_year: '5Y',
    returns: 17.1,
    years: '9',
  },
  {
    id: 3,
    image: Images.investing,
    name: 'Balanced Investing',
    risk: 'Medium',
    return_year: '5Y',
    returns: 17.1,
    years: '9',
  },
];

const FILTER_ITEMS = [
  {
    id: 1,
    key: 'sort_by',
    title: 'Sort by',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Popularity' },
      { id: 2, name: 'Ratings - High to Low' },
      { id: 3, name: '3Y Returns - High to Low' },
      { id: 4, name: '3Y Returns - Low to High' },
    ],
  },
  {
    id: 2,
    key: 'categories',
    title: 'Categories',
    filterType: 'checkbox',
    filters: [
      {
        id: 1,
        name: 'Equity',
        types: [
          { id: 101, name: 'Large Cap' },
          { id: 102, name: 'Mid Cap' },
          { id: 103, name: 'Small Cap' },
          { id: 104, name: 'Tech' },
          { id: 105, name: 'Infra' },
        ],
      },
      {
        id: 2,
        name: 'Debt',
        types: [
          { id: 201, name: 'Corporate Bond' },
          { id: 202, name: 'Liquid' },
          { id: 203, name: 'Short Duration' },
          { id: 204, name: 'Ultra Short' },
        ],
      },
      {
        id: 3,
        name: 'Hybrid',
        types: [
          { id: 301, name: 'Aggressive Hybrid' },
          { id: 302, name: 'Balanced Advantage' },
          { id: 303, name: 'Multi Asset' },
        ],
      },
    ],
  },
  {
    id: 3,
    key: 'risk',
    title: 'Risk',
    filterType: 'checkbox',
    filters: [
      { id: 1, name: 'High' },
      { id: 2, name: 'Low' },
      { id: 3, name: 'Low to Moderate' },
      { id: 4, name: 'Moderate' },
      { id: 5, name: 'Very High' },
    ],
  },
  {
    id: 4,
    key: 'amc',
    title: 'AMC',
    filterType: 'checkbox',
    filters: [
      { id: 33, name: '360 ONE Mutual Fund' },
      { id: 59, name: 'Abakkus Mutual Fund' },
      { id: 23, name: 'Aditya Birla Sun Life Mutual Fund' },
      { id: 55, name: 'Angel One Mutual Fund' },
      { id: 52, name: 'Helios Mutual Fund' },
      { id: 32, name: 'HSBC Mutual Fund' },
      { id: 17, name: 'ICICI Prudential Mutual Fund' },
      { id: 48, name: 'TRUST Mutual Fund' },
      { id: 56, name: 'Unifi Mutual Fund' },
      { id: 39, name: 'Union Mutual Fund' },
      { id: 37, name: 'UTI Mutual Fund' },
      { id: 47, name: 'WhiteOak Capital Mutual Fund' },
      { id: 53, name: 'Zerodha Mutual Fund' },
    ],
  },
];

const default_filters = {
  type: 'MF',
  sort_by: null,
  categories: [],
  risk: [],
  amc: [],
};
export default function Products(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>(MF_DATA);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [fundFilterModalStatus, setFundFilterModalStatus] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState(default_filters);

  useEffect(() => {
    setTimeout(() => {
      setScreenLoader(false);
    }, 500);
  }, []);

  // Function - handle tab select
  const _handleTabs = (id: number) => {
    setScreenLoader(true);
    setSelectedTab(id);

    const type = id === 1 ? 'MF' : id === 2 ? 'NFO' : 'MODEL_PORTFOLIO';

    const updatedFilters = {
      ...appliedFilters,
      type,
    };

    console.log('Updated Filters After Tab Change:', JSON.stringify(updatedFilters));

    setAppliedFilters(updatedFilters);

    setTimeout(() => {
      if (id === 1) setData(MF_DATA);
      else if (id === 2) setData(NFO);
      else setData(MODEL_PORTFOLIO);

      setScreenLoader(false);
    }, 0);
  };

  //Function to handle the clear filter
  // const clearFilters = () => {
  //   setAppliedFilters(null);
  //   setSelectedFilterId(1);
  // };

  //Function to handle the fund filter
  const _handleFundFilter = () => {
    setFundFilterModalStatus(true);
  };

  //Function to handle the primary modal button
  const _handleModalPrimary = (filters: SelectedFilters) => {
    const payload = {
      type: selectedTab === 1 ? 'MF' : selectedTab === 2 ? 'NFO' : 'MODEL_PORTFOLIO',
      ...filters,
    };
    setAppliedFilters(payload);
    setFundFilterModalStatus(false);
  };

  // Function - handle details
  const _handleDetails = () => {
    if (selectedTab == 1) {
      navigation.navigate('mf-detail', { id: 1 });
    } else if (selectedTab == 2) {
      navigation.navigate('nfo-details');
    } else {
      navigation.navigate('basket-details');
    }
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne, Styles.paddingBottom50]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          {screenLoader == true ? (
            <View style={[Styles.flexOne, Styles.center]}>
              <ScreenLoader type={2} />
            </View>
          ) : (
            <View style={[Styles.padding16, Styles.flexOne]}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Products Catalogue
              </Text>

              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubicLight,
                  Styles.colorCynder,
                  Styles.marginTop2,
                  Styles.marginBottom16,
                ]}
              >
                Explore investment products for your clients
              </Text>

              <Tabs type={4} data={TABS} selectedId={selectedTab} onSelect={_handleTabs} />

              <View style={[Styles.marginVertical16, Styles.height40]}>
                <SearchInput
                  type={1}
                  placeholder={'Search Here'}
                  placeholderTextColor={'#B5B5B7'}
                  editable={true}
                  autoFocus={false}
                  onPressItem={(val) => console.log(val)}
                  onPressFilter={() => _handleFundFilter()}
                />
              </View>

              <FlatList
                data={data}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[Styles.paddingBottom50]}
                keyExtractor={(item, index) => `key-${index}`}
                // style={Styles.flexGrowOne}
                renderItem={({ item }) => {
                  return (
                    <View style={[Styles.marginBottom8]}>
                      <FundCard data={item} type={selectedTab} onPress={_handleDetails} />
                    </View>
                  );
                }}
              />
            </View>
          )}
        </ImageBackground>
      </View>
      {fundFilterModalStatus && (
        <FundFiltersModal
          show={fundFilterModalStatus}
          filters={FILTER_ITEMS}
          selectedFilters={appliedFilters}
          onClose={() => setFundFilterModalStatus(false)}
          onSubmit={_handleModalPrimary}
        />
      )}
    </SafeAreaView>
  );
}
