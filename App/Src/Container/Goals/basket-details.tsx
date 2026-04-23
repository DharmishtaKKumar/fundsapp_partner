/* File : basket-details.tsx
 * Description : basket details
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import Accordion from 'react-native-collapsible/Accordion';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { RouteProp, useRoute } from '@react-navigation/native';
import { BarAreaChart, CircleChart } from '../../Components/Charts';
import Icon from '../../../Assets/icon';
import { Tabs } from '../../Components/Tabs';
import { PrimaryButton } from '../../Components/Buttons';
import BlurView from '@sbaiahmed1/react-native-blur';
import { ShareModal } from '../../Components/Modals';

const GRAPH_YEAR = [
  {
    id: 1,
    title: '1Y',
  },
  {
    id: 2,
    title: '3Y',
  },
  {
    id: 3,
    title: '5Y',
  },
];

const BASKET = [
  {
    id: 1,
    image: Images.house,
    name: 'Medium risk profile',
  },
  {
    id: 2,
    image: Images.retire,
    name: 'Investment above 5Y',
  },
];

const TABS = [
  {
    id: 1,
    name: 'Fund Holdings',
  },
  {
    id: 2,
    name: 'Allocation',
  },
];

const ALLOCATION_GRAPH = [
  { value: 40, color: '#FF6384', title: 'Equity' },
  { value: 30, color: '#36A2EB', title: 'Debt' },
  { value: 20, color: '#FFCE56', title: 'Others' },
];

const HOLDING_DATA = [
  {
    id: 1,
    title: 'Larsen & Toubro Ltd.',
    allocation: '25%',
    sector: 'Equity',
  },
  {
    id: 2,
    title: 'Dixon Technologies Ltd.',
    allocation: '65%',
    sector: 'Debt',
  },
  {
    id: 3,
    title: 'Tata Consultancy Services',
    allocation: '35%',
    sector: 'Others',
  },
  {
    id: 4,
    title: 'Infosys Ltd',
    allocation: '15%',
    sector: 'Debt',
  },
  {
    id: 5,
    title: 'Reliance Industries Ltd.',
    allocation: '8%',
    sector: 'Equity',
  },
];

const FAQs = [
  {
    id: 1,
    label: 'Why is balanced investing a smart choice?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 2,
    label: 'How does a balanced fund manage risk?',
    moreInfo: [
      {
        id: 2,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 3,
    label: 'Are balanced funds good for beginners?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
];

const BAR_GRAPH_DATA = [
  {
    value: 60,
    label: 'This Basket',
    frontColor: '#1877F2',
  },
  {
    value: 40,
    label: 'FD',
    frontColor: '#A5ACC3',
  },
];

// define types
type RootStackParamList = {
  'basket-details': { goal_data: any; type: number };
};

// define navigation type
type RouteType = RouteProp<RootStackParamList, 'basket-details'>;

const BasketDetails: React.FC = () => {
  const route = useRoute<RouteType>();
  const scrollRef = useRef<ScrollView>(null);

  // get param from navigation

  // useState variables
  const [shareModal, setShareModal] = useState<boolean>(false);
  const [goalData, setGoalData] = useState<any>(route.params?.goal_data);
  const [selectedYear, setSelectedYear] = useState<string>('1');
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [isAllocation, setIsAllocation] = useState<boolean>(true);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [type] = useState<number>(route?.params?.type);

  useFocusEffect(
    React.useCallback(() => {
      // Open the first FAQ when the screen is focused
      setActiveSections([0]);

      // Optional: scroll to top when FAQ opens
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }, []),
  );
  useEffect(() => {
    setGoalData(route.params?.goal_data);
  }, [route.params?.goal_data]);

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
  }

  //Function to select the year
  const _handleSelectYear = (id: number) => {
    setSelectedYear(id);
  };

  // Functions - handle share
  const _handleShare = () => {
    setShareModal(true);
  };

  // Functions - close share modal
  const _closeShareModal = () => {
    setShareModal(false);
  };

  // Function - handle accordion scroll
  const _handleAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <View
            style={[
              Styles.rowCenter,
              !isLastItem || (isLastItem && is_active)
                ? Styles.marginVertical8
                : Styles.marginTop12,
            ]}
          >
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginRight2,
              ]}
            >
              {content.label}
            </Text>
          </View>
          <Icon
            name="arrow"
            size={CONSTANTS.Width15}
            color={COLORS.CYNDER}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // render content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    console.log('is_active:', is_active);
    console.log('sections', sections);
    return (
      <View style={[]}>
        <FlatList
          data={content.moreInfo}
          bounces={false}
          overScrollMode={'never'}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          style={[Styles.flexGrowOne]}
          keyExtractor={(item, i) => `key-${i}`}
          renderItem={({ item }) => {
            return (
              <View key={index} style={[Styles.marginVertical8]}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {item.inDetail}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
            <HeaderTab
              navigationEnabled={true}
              type={1}
              screen_name={'Basket Details'}
              icon={false}
            />
          </View>

          <ScrollView
            ref={scrollRef}
            style={[Styles.flexOne]}
            contentContainerStyle={[Styles.paddingBottom100]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.paddingHorizontal16]}>
              <View
                style={[
                  Styles.marginTop16,
                  Styles.borderWidth1,
                  Styles.borderRadius32,
                  Styles.borderColorWhite,
                ]}
              >
                <View style={[Styles.padding16]}>
                  <Image
                    source={type == 1 ? goalData.image : Images.investing}
                    style={[Styles.height32, Styles.width32, Styles.marginBottom8]}
                  />

                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikMedium,
                        Styles.colorCynder,
                      ]}
                    >
                      Balanced Investing
                    </Text>
                  </View>

                  <View style={[Styles.paddingTop10, Styles.row, Styles.spaceBetween]}>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorDimGray,
                        ]}
                      >
                        5Y CAGR
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikRegular,
                          Styles.colorSeaGreen,
                        ]}
                      >
                        17.10%
                      </Text>
                    </View>

                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorDimGray,
                        ]}
                      >
                        Min. Investment
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                        ]}
                      >
                        ₹5,000
                      </Text>
                    </View>
                  </View>

                  <View style={[Styles.paddingTop16]}>
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Performance
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorDimGray,
                      ]}
                    >
                      ₹5,000 invested per month for 5Y
                    </Text>
                  </View>

                  <View style={[Styles.marginTop8]}>
                    <View style={[Styles.row]}>
                      <View>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorPrimary,
                          ]}
                        >
                          This basket
                        </Text>
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          ₹4.42 Lac{' '}
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight20,
                              Styles.rubikRegular,
                              Styles.colorSeaGreen,
                            ]}
                          >
                            (16.80%)
                          </Text>
                        </Text>
                      </View>
                      <View style={[Styles.marginLeft40]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          Fixed deposit
                        </Text>
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          ₹4.10 Lac{' '}
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight20,
                              Styles.rubikRegular,
                              Styles.colorSeaGreen,
                            ]}
                          >
                            (15.24%)
                          </Text>
                        </Text>
                      </View>
                    </View>
                    <View style={[Styles.center]}>
                      <BarAreaChart
                        data={BAR_GRAPH_DATA}
                        width={140}
                        bar_width={45}
                        maxValue={100}
                      />

                      <View
                        style={[
                          Styles.marginTop12,
                          Styles.backgroundColorWhiteOpacity50,
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical4,
                          Styles.borderWidth1,
                          Styles.row,
                          Styles.borderColorWhite,
                          Styles.borderRadius8,
                        ]}
                      >
                        {GRAPH_YEAR.map((item, index) => {
                          const is_selected = item.id == selectedYear;
                          return (
                            <TouchableOpacity
                              activeOpacity={CONSTANTS.activeOpacity}
                              key={index}
                              style={[
                                Styles.paddingHorizontal14,
                                Styles.paddingVertical4,
                                is_selected && [
                                  Styles.borderWidth1,
                                  Styles.borderColorPrimary,
                                  Styles.borderRadius4,
                                ],
                              ]}
                              onPress={() => _handleSelectYear(item.id)}
                            >
                              <Text
                                style={[
                                  Styles.fontSize10,
                                  Styles.lineHeight16,
                                  Styles.rubikRegular,
                                  Styles.colorCynder,
                                ]}
                              >
                                {item.title}
                              </Text>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  About Basket
                </Text>

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  This is suitable for
                </Text>

                <View style={[Styles.row, Styles.marginRight16]}>
                  {BASKET.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.marginRight16,
                          Styles.padding12,
                          Styles.marginTop16,
                          Styles.borderWidth1,
                          Styles.borderColorWhite,
                          Styles.borderRadius12,
                          Styles.backgroundColorWhiteOpacity70,
                        ]}
                      >
                        <Image source={item.image} style={[Styles.heightWidth24]} />
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight18,
                            Styles.rubikMedium,
                            Styles.colorCynder,
                            Styles.marginTop6,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={[Styles.marginTop24, Styles.rowCenter]}>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    Fund Composition
                  </Text>
                  <Icon
                    name="info"
                    size={CONSTANTS.Width14}
                    color={COLORS.CYNDER}
                    style={[Styles.marginLeft6]}
                  />
                </View>

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  This basket includes 5 Mutual Funds
                </Text>

                <View style={[Styles.marginTop16]}>
                  <Tabs type={3} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
                </View>

                {selectedTabId == 1 ? (
                  <View>
                    <View style={[Styles.marginTop12, Styles.row, Styles.spaceBetween]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        Holdings
                      </Text>
                      <View style={[Styles.row]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorPrimary,
                          ]}
                        >
                          {isAllocation == true ? 'Allocation' : 'Sector'}
                        </Text>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          onPress={() => setIsAllocation(!isAllocation)}
                        >
                          <Icon
                            name="upside-down"
                            size={CONSTANTS.Width16}
                            color={COLORS.PRIMARY_COLOR}
                            style={[Styles.marginLeft6]}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <View style={[Styles.paddingTop16]}>
                      {HOLDING_DATA.map((item, index) => {
                        return (
                          <View
                            style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}
                            key={index}
                          >
                            <View style={[Styles.width174]}>
                              <Text
                                style={[
                                  Styles.fontSize12,
                                  Styles.lineHeight16,
                                  Styles.rubikRegular,
                                  Styles.colorCynder,
                                ]}
                              >
                                {item.title}
                              </Text>
                            </View>
                            <View style={[]}>
                              <Text
                                style={[
                                  Styles.fontSize12,
                                  Styles.lineHeight16,
                                  Styles.rubikRegular,
                                  Styles.colorCynder,
                                ]}
                              >
                                {isAllocation == true ? item.allocation : item.sector}
                              </Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                ) : (
                  <View
                    style={[
                      Styles.marginTop30,
                      Styles.marginBottom14,
                      Styles.rowCenter,
                      Styles.flexThree,
                    ]}
                  >
                    <View style={[Styles.flexOne]}>
                      <CircleChart data={ALLOCATION_GRAPH} />
                    </View>

                    <View style={[Styles.flexTwo, Styles.marginLeft12]}>
                      <FlatList
                        data={ALLOCATION_GRAPH}
                        bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps="always"
                        showsVerticalScrollIndicator={false}
                        numColumns={2}
                        contentContainerStyle={[Styles.marginTop8]}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                          return (
                            <View style={[Styles.width118, Styles.marginBottom16]} key={index}>
                              <View style={[Styles.rowCenter]}>
                                <View
                                  style={[
                                    Styles.heightWidth6,
                                    Styles.borderRadius10,
                                    Styles.marginRight6,
                                    { backgroundColor: item.color },
                                  ]}
                                />
                                <Text
                                  style={[
                                    Styles.rubikMedium,
                                    Styles.fontSize14,
                                    Styles.lineHeight20,
                                    Styles.colorCynder,
                                    Styles.marginRight2,
                                  ]}
                                >
                                  {item.value}%
                                </Text>
                                <Text
                                  style={[
                                    Styles.rubicRegualr,
                                    Styles.fontSize14,
                                    Styles.lineHeight20,
                                    Styles.colorCynder,
                                  ]}
                                >
                                  {item.title}
                                </Text>
                              </View>
                            </View>
                          );
                        }}
                      />
                    </View>
                  </View>
                )}

                <View
                  style={[
                    Styles.height1,
                    Styles.width328,
                    Styles.backgroundColorLightSilver,
                    Styles.marginTop8,
                    Styles.marginBottom24,
                  ]}
                />

                {type == 2 ? (
                  <View>
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                        Styles.marginBottom4,
                      ]}
                    >
                      Proposal Notes
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorDarkCharcoal,
                        Styles.marginBottom4,
                      ]}
                    >
                      Proposal Notes (Optional)
                    </Text>
                    <View
                      style={[
                        Styles.backgroundColorWhiteOpacity43,
                        Styles.borderWidth1,
                        Styles.borderColorGainsboro,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical8,
                        Styles.borderRadius12,
                        Styles.marginBottom24,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                          Styles.marginBottom16,
                        ]}
                      >
                        This portfolio is designed to balance growth with moderate risk. Suitable
                        for clients with 7+ year horizon.
                      </Text>
                    </View>
                  </View>
                ) : (
                  <View>
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      FAQs
                    </Text>
                    <View style={[Styles.marginBottom24]}>
                      <Accordion
                        activeSections={activeSections}
                        sections={FAQs}
                        initialNumToRender={10}
                        touchableProps={{ activeOpacity: 0.8 }}
                        renderHeader={_renderHeader}
                        renderContent={_renderContent}
                      />
                    </View>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
          <View
            style={[
              Styles.position,
              {
                bottom: 0,
                left: 0,
                right: 0,
              },
            ]}
          >
            <BlurView
              style={[
                Styles.padding16,
                Styles.borderTopLeftRadius12,
                Styles.borderTopRightRadius12,
              ]}
              blurType="light"
              blurAmount={30}
              reducedTransparencyFallbackColor="white"
            >
              {type === undefined ? (
                <PrimaryButton
                  is_both={false}
                  label="Share with client"
                  is_margin16={true}
                  onPress={() => console.log('sharing...')}
                />
              ) : (
                <PrimaryButton
                  is_both={true}
                  secLabel="Download as PDF"
                  primaryLabel="Share with client"
                  is_margin16={true}
                  onPress={() => console.log('downloading...')}
                />
              )}
            </BlurView>
          </View>
        </ImageBackground>
        {shareModal && (
          <ShareModal
            show={shareModal}
            link="https://fundsapp/healthscore/12345"
            onClose={_closeShareModal}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default BasketDetails;
