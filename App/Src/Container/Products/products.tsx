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
// import { useNavigation } from '@react-navigation/native';
import { Tabs } from '../../Components/Tabs';
// import { StackNavigationProp } from '@react-navigation/stack';
import { SearchInput } from '../../Components/TextInputs';
import { FundCard } from '../../Components/Cards';
import { ScreenLoader } from '../../Components/Other';

// Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'product-details': undefined;
// };

// // Define the navigation prop type
// type NavigationType = StackNavigationProp<RootStackParamList>;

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

export default function Products(): React.JSX.Element {
  // navigation variable
  //   const navigation = useNavigation<NavigationType>();

  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>(MF_DATA);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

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
                      <FundCard data={item} type={selectedTab} />
                    </View>
                  );
                }}
              />
            </View>
          )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}
