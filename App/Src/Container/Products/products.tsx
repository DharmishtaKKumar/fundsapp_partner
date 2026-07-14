/* File : products.tsx
 * Description : products tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, StatusBar, ActivityIndicator, ImageBackground, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { Tabs } from '../../Components/Tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { SearchInput } from '../../Components/TextInputs';
import { FundCard } from '../../Components/Cards';
import { ScreenLoader } from '../../Components/Other';
import { FundFiltersModal } from '../../Components/Modals';
import { Service } from '../../../Service';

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
  const isFocused = useIsFocused();
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [screenLoading, setScreenLoading] = useState<boolean>(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [mfFundListData, setMfFundListData] = useState<any[]>([]);

  const [nfoFundListData, setNfoFundListData] = useState<any[]>([]);
  const [portfolioFundListData, setPortfolioFundListData] = useState<any[]>([]);
  const [fundFilterModalStatus, setFundFilterModalStatus] = useState<boolean>(false);
  const [filterList, setFilterList] = useState(1);
  const [appliedFilters, setAppliedFilters] = useState(default_filters);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [listLoading, setListLoading] = useState<boolean>(false);
  // synchronous guard so onEndReached can't fire another fetch while one is in flight
  const isFetchingRef = useRef<boolean>(false);
  // tracks the currently active tab so a stale fetch can't hide the loader for another tab
  const activeTabRef = useRef<number>(selectedTab);

  useEffect(() => {
    activeTabRef.current = selectedTab;
  }, [selectedTab]);

  // route the list fetch to the API matching the selected tab
  const _getFundListByTab = (page: number) => {
    if (selectedTab === 2) {
      _getNfoList(page);
    } else if (selectedTab === 3) {
      _getPortfolioList(page);
    } else {
      _getMfList(page);
    }
  };

  // only the fetch belonging to the active tab may clear the full-screen loader
  const _finishLoading = (tab: number) => {
    setFooterLoader(false);
    isFetchingRef.current = false;
    if (activeTabRef.current === tab) {
      setScreenLoading(false);
      setListLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      setScreenLoading(true);
      // when returning to Products, always focus the MF tab and reset filters
      setSelectedTab(1);
      setAppliedFilters(default_filters);
      _getProductFilter(1);
      (async () => {
        setPageNum(1);
        setEndReached(false);
        setMfFundListData([]);
        setNfoFundListData([]);
        setPortfolioFundListData([]);
      })();
    }
  }, [isFocused]);

  useEffect(() => {
    if (!isFocused) return;
    setScreenLoading(true);
    setPageNum(1);
    setEndReached(false);
    _getFundListByTab(1);
  }, [isFocused, appliedFilters, selectedTab]);

  // debounce the search input, then refetch the fund list filtered by scheme_name
  useEffect(() => {
    if (!isFocused) return;
    const handler = setTimeout(() => {
      setListLoading(true);
      setPageNum(1);
      setEndReached(false);
      _getFundListByTab(1);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchText]);

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    console.log('handle pagination page_num', page_num);
    if (isFetchingRef.current || footerLoader || endReached) return;
    const nextPage = pageNum + 1;
    isFetchingRef.current = true;
    setFooterLoader(true);
    setPageNum(nextPage);
    _getFundListByTab(nextPage);
  };

  // Function - handle tab select
  const _handleTabs = (id: number) => {
    setScreenLoading(true);
    setSelectedTab(id);
    // clear any applied filters when switching tabs
    setAppliedFilters(default_filters);
    _getProductFilter(id)

    // const type = id === 1 ? 'MF' : id === 2 ? 'NFO' : 'MODEL_PORTFOLIO';

    // const updatedFilters = {
    //   ...appliedFilters,
    //   type,
    // };

    // console.log('Updated Filters After Tab Change:', JSON.stringify(updatedFilters));

    // setAppliedFilters(updatedFilters);

    // setTimeout(() => {
    //   if (id === 1) setData(MF_DATA);
    //   else if (id === 2) setData(NFO);
    //   else setData(MODEL_PORTFOLIO);

    //   setScreenLoading(false);
    // }, 0);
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
  const _handleDetails = (mf_id?: number) => {
    if (selectedTab == 1) {
      navigation.navigate('mf-detail', { id: mf_id });
    } else if (selectedTab == 2) {
      navigation.navigate('nfo-details');
    } else {
      navigation.navigate('basket-details');
    }
  };

    // Function - api to get the fund list
  async function _getProductFilter(filter_id: number) {
    const get = false;
    const api = 'product/filters';
    const params = {
      type: filter_id,
    };

    try {
      const response = await Service(get, api, params, null);
      console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        setFilterList(response.data);
      } else if (response.status_code == 400) {
        setFilterList([]);
      }
    } catch (err) {
      console.log('Something went wrong while fetching dashboard data. ', err);
    } finally {
   
    }
  }

  // Function - api to get the fund list
  async function _getMfList(page_no: number) {
    const get = false;
    const api = 'product/mf/list';
    const params = {
      page_num: page_no,
      page_size: 10,
      amc_id: appliedFilters.amc ?? [],
      scheme_name: searchText.trim(),
      scheme_category: selectedTab != null ? [selectedTab] : [],
      sort_by_returns: null,
      risk: appliedFilters.risk ?? [],
      daily_sip: true,
    };

    try {
      const response = await Service(get, api, params, null);
      console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

      if (response.status_code == 200) {
        const data = response?.data;
        const newFunds = data?.funds || [];
        if (data?.total_count == 0) {
          setEndReached(true);
          setMfFundListData([]);
        } else {
          if (page_no >= data.total_pages || newFunds.length === 0) {
            setEndReached(true);
          }
          if (page_no === 1) {
            setMfFundListData(newFunds);
          } else {
            setMfFundListData((prev) => [...prev, ...newFunds]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_no == 1) {
          setMfFundListData([]);
        }
      } else {
        setEndReached(true);
      }
    } catch (err) {
      console.log('Something went wrong while fetching dashboard data. ', err);
    } finally {
      _finishLoading(1);
    }
  }

    // Function - api to get the nfo fund list
  async function _getNfoList(page_no: number) {
    const get = false;
    const api = 'product/nfo/list';
    const params = {
      page_num: page_no,
      page_size: 10,
      amc_id: appliedFilters.amc ?? [],
      scheme_name: searchText.trim(),
      scheme_category: selectedTab != null ? [selectedTab] : [],
      sort_by_returns: null,
      risk: appliedFilters.risk ?? [],
      daily_sip: true,
    };

    try {
      const response = await Service(get, api, params, null);
      console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

      if (response.status_code == 200) {
        const data = response?.data;
        const newFunds = data?.funds || [];
        if (data?.total_count == 0) {
          setEndReached(true);
          setNfoFundListData([]);
        } else {
          if (page_no >= data.total_pages || newFunds.length === 0) {
            setEndReached(true);
          }
          if (page_no === 1) {
            setNfoFundListData(newFunds);
          } else {
            setNfoFundListData((prev) => [...prev, ...newFunds]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_no == 1) {
          setNfoFundListData([]);
        }
      } else {
        setEndReached(true);
      }
    } catch (err) {
      console.log('Something went wrong while fetching dashboard data. ', err);
    } finally {
      _finishLoading(2);
    }
  }

     // Function - api to get the portfolio fund list
  async function _getPortfolioList(page_no: number) {
    const get = false;
    const api = 'product/basket/list';
    const params = {
      page_num: page_no,
      page_size: 10,
      amc_id: appliedFilters.amc ?? [],
      scheme_name: searchText.trim(),
      scheme_category: selectedTab != null ? [selectedTab] : [],
      sort_by_returns: null,
      risk: appliedFilters.risk ?? [],
      daily_sip: true,
    };

    try {
      const response = await Service(get, api, params, null);
      console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

      if (response.status_code == 200) {
        const data = response?.data;
        const newFunds = data?.portfolios || [];
        const totalPages = data?.total_pages ?? 0;
        if (data?.total_items == 0) {
          setEndReached(true);
          setPortfolioFundListData([]);
        } else {
          if (page_no >= totalPages || newFunds.length === 0) {
            setEndReached(true);
          }
          if (page_no === 1) {
            setPortfolioFundListData(newFunds);
          } else if (newFunds.length > 0) {
            setPortfolioFundListData((prev) => [...prev, ...newFunds]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_no == 1) {
          setPortfolioFundListData([]);
        }
      } else {
        setEndReached(true);
      }
    } catch (err) {
      console.log('Something went wrong while fetching dashboard data. ', err);
    } finally {
      _finishLoading(3);
    }
  }
  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne, Styles.paddingBottom50]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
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
                value={searchText}
                onPressItem={(val) => setSearchText(val)}
                onPressFilter={() => _handleFundFilter()}
              />
            </View>
            {screenLoading || listLoading ? (
              <View style={[Styles.flexOne, Styles.center]}>
                <ScreenLoader type={2} />
              </View>
            ) : (
              <FlatList
                data={selectedTab == 1 ?mfFundListData: selectedTab == 2 ?nfoFundListData: portfolioFundListData}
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
                      <FundCard
                        data={item}
                        type={selectedTab}
                        onPress={() => _handleDetails(item.mf_id)}
                      />
                    </View>
                  );
                }}
                onEndReachedThreshold={0.6}
                onEndReached={() => {
                  _handlePagination(pageNum);
                }}
                ListFooterComponent={() => {
                  return (
                    <>
                      {footerLoader == true && (
                        <View style={[Styles.flexOne, Styles.center, Styles.marginVertical24]}>
                          <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                      )}
                    </>
                  );
                }}
                ListEmptyComponent={
                  <View style={[Styles.center, Styles.paddingTop40]}>
                    <Text>No data found</Text>
                  </View>
                }
              />
            )}
          </View>
        </ImageBackground>
      </View>
      {fundFilterModalStatus && (
        <FundFiltersModal
          show={fundFilterModalStatus}
          filters={filterList}
          selectedFilters={appliedFilters}
          onClose={() => setFundFilterModalStatus(false)}
          onSubmit={_handleModalPrimary}
        />
      )}
    </SafeAreaView>
  );
}
