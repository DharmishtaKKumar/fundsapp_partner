/* File : clients.tsx
 * Description : clients tab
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
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { SearchInput } from '../../Components/TextInputs';
import { ClientCard } from '../../Components/Cards';
import { StackNavigationProp } from '@react-navigation/stack';
import { FundFiltersModal } from '../../Components/Modals';

const CLIENT_LIST = [
  {
    id: 1,
    name: 'Ramesh S Rajeev',
    status: 'Active',
    segments: [
      { label: 'HNI', dotColor: 'red' as const },
      { label: 'Retail', dotColor: 'green' as const },
    ],
    aum: '₹5000',
    sipAmount: '₹5000',
    kycStatus: 'Verified',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    status: 'Active',
    segments: [{ label: 'Retail', dotColor: 'green' as const }],
    aum: '₹12,000',
    sipAmount: '₹3000',
    kycStatus: 'Verified',
  },
  {
    id: 3,
    name: 'Vikram Mehta',
    status: 'Inactive',
    segments: [
      { label: 'HNI', dotColor: 'red' as const },
      { label: 'Retail', dotColor: 'green' as const },
    ],
    aum: '₹2.5L',
    sipAmount: '₹10,000',
    kycStatus: 'Pending',
  },
];

const FUND_FILTERS = [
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

export default function Clients(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [fundFilterModalStatus, setFundFilterModalStatus] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState<any>(null);

  const _handleClientPress = (id: number) => {
    const client = CLIENT_LIST.find((c) => c.id === id);
    if (client) {
      navigation.navigate('client-details', { client });
    }
  };

  const _handleAddClient = () => {
    (navigation as any).navigate('add-client');
  };

  //Function to handle the search
  const _handleSearch = () => {
    navigation.navigate('search-fund');
  };

  //Function to handle the fund filter
  const _handleFundFilter = () => {
    setFundFilterModalStatus(true);
  };

  //Function to handle the primary modal button
  const _handleModalPrimary = (filters: any) => {
    console.log('Applied Filters:', filters);
    setAppliedFilters(filters);
    setFundFilterModalStatus(false);
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne, Styles.marginBottom32]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.marginBottom100]}>
              <View style={[Styles.rowSpaceCenter, Styles.alignItemsCenter]}>
                <View>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight32,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Clients
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubicLight,
                      Styles.colorCynder,
                    ]}
                  >
                    Track, onboard, and support clients
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_handleAddClient}
                  style={[
                    Styles.paddingVertical8,
                    Styles.paddingHorizontal16,
                    Styles.borderRadius32,
                    Styles.borderWidth1,
                    Styles.borderColorPrimary,
                  ]}
                >
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorPrimary,
                    ]}
                  >
                    Add client
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                <SearchInput
                  type={1}
                  placeholder={'Search with name / PAN / Mobile no '}
                  placeholderTextColor={'#B5B5B7'}
                  editable={false}
                  autoFocus={false}
                  onPressSearchFundScreen={() => _handleSearch()}
                  onPressFilter={() => _handleFundFilter()}
                />
              </View>

              <FlatList
                data={CLIENT_LIST}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                keyExtractor={(item) => `client-${item.id}`}
                renderItem={({ item }) => (
                  <ClientCard data={item} onPress={(id) => _handleClientPress(id)} />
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
