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
    title: 'Sort by',
    filterType: 'radio',
    filters: [
      {
        id: 1,
        name: 'Popularity',
      },
      {
        id: 2,
        name: 'Ratings - High to Low',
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
    title: 'Sub category',
    filterType: 'checkbox',
    filters: [
      {
        id: 1,
        name: 'Debt',
      },
      {
        id: 2,
        name: 'Equity',
      },
      {
        id: 3,
        name: 'Hybrid',
      },
    ],
  },
  {
    id: 3,
    title: 'Risk',
    filterType: 'checkbox',
    filters: [
      {
        id: 1,
        name: 'High',
      },
      {
        id: 2,
        name: 'Low',
      },
      {
        id: 3,
        name: 'Low to Moderate',
      },
      {
        id: 4,
        name: 'Moderate',
      },
      {
        id: 5,
        name: 'Very High',
      },
    ],
  },
  {
    id: 4,
    title: 'AMC',
    filterType: 'checkbox',
    filters: [
      {
        id: 33,
        label: '360 ONE Mutual Fund',
      },
      {
        id: 59,
        label: 'Abakkus Mutual Fund',
      },
      {
        id: 23,
        label: 'Aditya Birla Sun Life Mutual Fund',
      },
      {
        id: 55,
        label: 'Angel One Mutual Fund',
      },
      {
        id: 40,
        label: 'Axis Mutual Fund',
      },
      {
        id: 51,
        label: 'Bajaj Finserv Mutual Fund',
      },
      {
        id: 26,
        label: 'Bandhan Mutual Fund',
      },
      {
        id: 38,
        label: 'Bank of India Mutual Fund',
      },
      {
        id: 34,
        label: 'Baroda BNP Paribas Mutual Fund',
      },
      {
        id: 20,
        label: 'Canara Robeco Mutual Fund',
      },
      {
        id: 31,
        label: 'Capitalmind Mutual Fund',
      },
      {
        id: 60,
        label: 'Choice Mutual Fund',
      },
      {
        id: 12,
        label: 'DSP Mutual Fund',
      },
      {
        id: 13,
        label: 'Edelweiss Mutual Fund',
      },
      {
        id: 27,
        label: 'Franklin Templeton Mutual Fund',
      },
      {
        id: 44,
        label: 'Groww Mutual Fund',
      },
      {
        id: 30,
        label: 'HDFC Mutual Fund',
      },
      {
        id: 52,
        label: 'Helios Mutual Fund',
      },
      {
        id: 32,
        label: 'HSBC Mutual Fund',
      },
      {
        id: 17,
        label: 'ICICI Prudential Mutual Fund',
      },
      {
        id: 36,
        label: 'Invesco Mutual Fund',
      },
      {
        id: 14,
        label: 'ITI Mutual Fund',
      },
      {
        id: 57,
        label: 'JioBlackRock Mutual Fund',
      },
      {
        id: 16,
        label: 'JM Financial Mutual Fund',
      },
      {
        id: 29,
        label: 'Kotak Mahindra Mutual Fund',
      },
      {
        id: 24,
        label: 'LIC Mutual Fund',
      },
      {
        id: 46,
        label: 'Mahindra Manulife Mutual Fund',
      },
      {
        id: 15,
        label: 'Mirae Asset Mutual Fund',
      },
      {
        id: 42,
        label: 'Motilal Oswal Mutual Fund',
      },
      {
        id: 41,
        label: 'Navi Mutual Fund',
      },
      {
        id: 25,
        label: 'Nippon India Mutual Fund',
      },
      {
        id: 49,
        label: 'NJ Mutual Fund',
      },
      {
        id: 54,
        label: 'Old Bridge Mutual Fund',
      },
      {
        id: 43,
        label: 'PGIM India Mutual Fund',
      },
      {
        id: 45,
        label: 'PPFAS Mutual Fund',
      },
      {
        id: 11,
        label: 'Quant Mutual Fund',
      },
      {
        id: 35,
        label: 'Quantum Mutual Fund',
      },
      {
        id: 50,
        label: 'Samco Mutual Fund',
      },
      {
        id: 19,
        label: 'SBI Mutual Fund',
      },
      {
        id: 22,
        label: 'Shriram Mutual Fund',
      },
      {
        id: 28,
        label: 'Sundaram Mutual Fund',
      },
      {
        id: 18,
        label: 'Tata Mutual Fund',
      },
      {
        id: 21,
        label: 'Taurus Mutual Fund',
      },
      {
        id: 58,
        label: 'The Wealth Company Mutual Fund',
      },
      {
        id: 48,
        label: 'TRUST Mutual Fund',
      },
      {
        id: 56,
        label: 'Unifi Mutual Fund',
      },
      {
        id: 39,
        label: 'Union Mutual Fund',
      },
      {
        id: 37,
        label: 'UTI Mutual Fund',
      },
      {
        id: 47,
        label: 'WhiteOak Capital Mutual Fund',
      },
      {
        id: 53,
        label: 'Zerodha Mutual Fund',
      },
    ],
  },
];

export default function Products(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>(MF_DATA);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [fundFilterModalStatus, setFundFilterModalStatus] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setScreenLoader(false);
    }, 500);
  }, []);

  // Function - handle tab select
  const _handleTabs = (id: number) => {
    setScreenLoader(true);
    setSelectedTab(id);

    setTimeout(() => {
      if (id === 1) {
        setData(MF_DATA);
      } else if (id === 2) {
        setData(NFO);
      } else if (id === 3) {
        setData(MODEL_PORTFOLIO);
      }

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
    console.log('Applied Filters:', filters);
    setAppliedFilters(filters);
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
                  onPressFilter={() => _handleFundFilter()}
                />
              </View>

              <FlatList
                data={data}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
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
