/* File : order-detail.tsx
 * Description : order-detail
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import Accordion from 'react-native-collapsible/Accordion';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const ORDER_DETAIL = [
  {
    id: 1,
    image: Images.icici,
    label: 'ICICI Prudential Large Cap Fund Direct Growth ',
    moreInfo: [
      {
        amount: '₹59090',
        units: '3.12',
        nav: '₹30.9',
        allocated_date: '04 Jul 2025',
        transaction_id: 98753125,
        order_initiated: '03 Jul 25',
        payment_received: '03 Jul 25',
        order_submitted: '03 Jul 25',
        units_allocated: '03 Jul 25',
      },
    ],
  },
  {
    image: Images.icici,
    label: 'ICICI Prudential Large Cap Fund Direct Growth ',
    moreInfo: [
      {
        amount: '₹59090',
        units: '3.12',
        nav: '₹30.9',
        allocated_date: '04 Jul 2025',
        transaction_id: 98753125,
        order_initiated: '03 Jul 25',
        payment_received: '03 Jul 25',
        order_submitted: '03 Jul 25',
        units_allocated: '03 Jul 25',
      },
    ],
  },
  {
    image: Images.icici,
    label: 'ICICI Prudential Large Cap Fund Direct Growth ',
    moreInfo: [
      {
        amount: '₹9090',
        units: '3.12',
        nav: '₹30.9',
        allocated_date: '04 Jul 2025',
        transaction_id: 98753125,
        order_initiated: '03 Jul 25',
        payment_received: '03 Jul 25',
        order_submitted: '03 Jul 25',
        units_allocated: '03 Jul 25',
      },
    ],
  },
];
const OrderDetail: React.FC = () => {
  const route = useRoute<RouteType>();
  const scrollRef = useRef<ScrollView>(null);
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [activeSections, setActiveSections] = useState<any>([]);
  const [subOrderList, setSubOrderList] = useState<boolean>(route.params.sub_order_list);
  const [viewOrderDetails, setViewOrderDetails] = useState<boolean>(false);

  useFocusEffect(
    React.useCallback(() => {
      // Open the first FAQ when the screen is focused
      setActiveSections([0]);

      // Optional: scroll to top when FAQ opens
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }, []),
  );

  useEffect(() => {
    setSubOrderList(route.params.sub_order_list);
  }, [route.params.sub_order_list]);

  // handing go back
  const _goBack = () => {
    navigation.navigate('order-list');
  };

  //Function to handle the order detail
  const _handleOrderDetail = () => {};

  //INLINE COMPONENT
  const OrderInfo = (data) => {
    return (
      <View style={[Styles.paddingTop12]}>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorIronSideGrey,
            data.end == true && Styles.alignSelfFlexEnd,
          ]}
        >
          {data.title}
        </Text>
        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.rubikRegular,
            data.end == true && Styles.alignSelfFlexEnd,
            data.status
              ? data.value == 'Success'
                ? Styles.colorSeaGreen
                : data.value == 'In-Progress'
                ? Styles.colorOrangeLight
                : Styles.colorLavaRed
              : Styles.colorCynder,
          ]}
        >
          {data.value}
        </Text>
      </View>
    );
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
      <View
        style={[
          Styles.marginBottom16,
          Styles.paddingHorizontal8,
          Styles.paddingVertical12,
          Styles.backgroundColorGreyOpacity10,
          Styles.borderWidth1,
          Styles.borderColorWhite,
          Styles.borderRadius16,
        ]}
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
            <Image source={content.image} style={[Styles.heightWidth24, Styles.marginRight8]} />
            <Text
              style={[
                Styles.width190,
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
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _handleAccordion(index, is_active)}
          >
            <Text
              style={[
                Styles.rubikMedium,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorPrimary,
                Styles.dottedUnderlinePrimary,
              ]}
            >
              {is_active ? 'Less details' : 'View details'}
            </Text>
          </TouchableOpacity>
        </View>
        {is_active &&
          content.moreInfo.map((item, i) => (
            <View key={i} style={[Styles.marginTop8]}>
              <View style={[Styles.spaceBetween, Styles.row]}>
                <OrderInfo title={'Amount'} value={_formatToRupees(item.amount)} />
                <OrderInfo title={'Units'} value={item.units} end={true} />
              </View>
              <View style={[Styles.spaceBetween, Styles.row]}>
                <OrderInfo title={'NAV'} value={item.nav} />
                <OrderInfo title={'Date'} value={item.allocated_date} end={true} />
              </View>
              <View style={[Styles.spaceBetween, Styles.row]}>
                <OrderInfo title={'Transaction ID'} value={item.transaction_id} />
              </View>
              <View style={[Styles.height1, Styles.backgroundGreyGoose, Styles.marginVertical16]} />

              <View>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorCynder,
                    Styles.rubikRegular,
                  ]}
                >
                  Transaction Status
                </Text>

                <View>
                  {/* {item.order_initiated ?  */}
                  <View style={[Styles.row]}>
                    <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                      <Icon
                        name={'tick-circle-green'}
                        size={CONSTANTS.Width20}
                        color={COLORS.SEA_GREEN}
                      />
                      {/* <Image
                        source={Images.circle_tick_icon}
                        style={[Styles.height20, Styles.width20]}
                      /> */}
                      <Image source={Images.line_dotted} style={[Styles.height32, Styles.width1]} />
                    </View>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight14,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        Order initiated
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.order_initiated}
                      </Text>
                    </View>
                  </View>

                  <View style={[Styles.row]}>
                    <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                      <Icon
                        name={'tick-circle-green'}
                        size={CONSTANTS.Width20}
                        color={COLORS.SEA_GREEN}
                      />
                      {/* <Image
                        source={Images.circle_tick_icon}
                        style={[Styles.height20, Styles.width20]}
                      /> */}
                      <Image source={Images.line_dotted} style={[Styles.height32, Styles.width1]} />
                    </View>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight14,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        Payment received
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.payment_received}
                      </Text>
                    </View>
                  </View>
                  <View style={[Styles.row]}>
                    <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                      <Icon
                        name={'tick-circle-green'}
                        size={CONSTANTS.Width20}
                        color={COLORS.SEA_GREEN}
                      />
                      {/* <Image
                        source={Images.circle_tick_icon}
                        style={[Styles.height20, Styles.width20]}
                      /> */}

                      <Image source={Images.line_dotted} style={[Styles.height32, Styles.width1]} />
                    </View>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight14,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        Order submitted to AMC
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.order_submitted}
                      </Text>
                    </View>
                  </View>
                  <View style={[Styles.row]}>
                    <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                      <Icon
                        name={'tick-circle-green'}
                        size={CONSTANTS.Width20}
                        color={COLORS.SEA_GREEN}
                      />
                      {/* <Image
                        source={Images.circle_tick_icon}
                        style={[Styles.height20, Styles.width20]}
                      /> */}
                    </View>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight14,
                          Styles.colorCynder,
                          Styles.rubikRegular,
                        ]}
                      >
                        Units allocated
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorIronSideGrey,
                          Styles.rubikRegular,
                        ]}
                      >
                        {item.units_allocated}
                      </Text>
                    </View>
                  </View>
                  {/* } */}
                </View>
              </View>
            </View>
          ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            ref={scrollRef}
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
                  Order details
                </Text>
              </View>

              <View
                style={[
                  Styles.backgroundColorGreyOpacity10,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.marginTop16,
                  Styles.padding8,
                  Styles.borderRadius16,
                ]}
              >
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.spaceBetween,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.backgroundColorGreyOpacity50,
                    Styles.marginTop8,
                    Styles.padding12,
                    Styles.borderRadius12,
                  ]}
                >
                  <View style={[Styles.rowCenter]}>
                    <Image
                      source={Images.house}
                      resizeMode={'contain'}
                      style={[Styles.heightWidth24, Styles.marginRight8]}
                    />

                    <View style={[Styles.width160]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorCynder,
                          Styles.rubikMedium,
                        ]}
                      >
                        Dream House
                      </Text>
                    </View>
                  </View>
                  <View
                    style={[
                      Styles.paddingVertical4,
                      Styles.paddingHorizontal8,
                      Styles.backgroundColorPrimaryOpacity30,
                      Styles.borderRadius16,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.rubikRegular,
                        Styles.colorPrimary,
                      ]}
                    >
                      SIP
                    </Text>
                  </View>
                </View>
                <View style={[Styles.spaceBetween, Styles.row]}>
                  <OrderInfo title={'Date'} value={'04 Jul 2025'} />
                  <OrderInfo title={'Amount'} value={_formatToRupees(5000)} end={true} />
                </View>

                <View style={[Styles.spaceBetween, Styles.row]}>
                  <OrderInfo title={'Payment status'} status={true} value={'Success'} />
                  <OrderInfo title={'Order status'} status={true} value={'Success'} end={true} />
                </View>
                {subOrderList == false && (
                  <>
                    <View style={[Styles.spaceBetween, Styles.row]}>
                      <OrderInfo title={'NAV'} value={'-'} />
                      <OrderInfo title={'Units'} value={'-'} end={true} />
                    </View>
                    <View style={[Styles.spaceBetween, Styles.row]}>
                      <OrderInfo title={'Transaction ID'} value={'98753125'} />
                      <OrderInfo title={'Allocated date'} value={'-'} end={true} />
                    </View>

                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[Styles.alignSelfFlexEnd, Styles.marginTop12]}
                      onPress={() => setViewOrderDetails(!viewOrderDetails)}
                    >
                      <Text
                        style={[
                          Styles.rubikMedium,
                          Styles.fontSize12,
                          Styles.lineHeight18,
                          Styles.colorPrimary,
                          Styles.dottedUnderlinePrimary,
                        ]}
                      >
                        {viewOrderDetails ? 'Less details' : 'View details'}
                      </Text>
                    </TouchableOpacity>

                    {viewOrderDetails && (
                      <>
                        <View
                          style={[
                            Styles.alignSelfCenter,
                            Styles.height1,
                            Styles.backgroundColorLightishSilver,
                            Styles.width312,
                            Styles.marginVertical12,
                          ]}
                        />
                        <View>
                          <Text
                            style={[
                              Styles.fontSize16,
                              Styles.lineHeight24,
                              Styles.colorCynder,
                              Styles.rubikRegular,
                            ]}
                          >
                            Transaction Status
                          </Text>

                          <View style={[Styles.paddingTop12]}>
                            {/* {item.order_initiated ?  */}
                            <View style={[Styles.row]}>
                              <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                                <Icon
                                  name={'tick-circle-green'}
                                  size={CONSTANTS.Width20}
                                  color={COLORS.SEA_GREEN}
                                />
                                {/* <Image
                                  source={Images.circle_tick_icon}
                                  style={[Styles.height20, Styles.width20]}
                                /> */}
                                <Image
                                  source={Images.line_dotted}
                                  style={[Styles.height32, Styles.width1]}
                                />
                              </View>
                              <View>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight14,
                                    Styles.colorCynder,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  Order initiated
                                </Text>
                                <Text
                                  style={[
                                    Styles.fontSize10,
                                    Styles.lineHeight14,
                                    Styles.colorIronSideGrey,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  03 Jul 25
                                </Text>
                              </View>
                            </View>

                            <View style={[Styles.row]}>
                              <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                                <Icon
                                  name={'tick-circle-green'}
                                  size={CONSTANTS.Width20}
                                  color={COLORS.SEA_GREEN}
                                />
                                {/* <Image
                                  source={Images.circle_tick_icon}
                                  style={[Styles.height20, Styles.width20]}
                                /> */}
                                <Image
                                  source={Images.line_dotted}
                                  style={[Styles.height32, Styles.width1]}
                                />
                              </View>
                              <View>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight14,
                                    Styles.colorCynder,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  Payment received
                                </Text>
                                <Text
                                  style={[
                                    Styles.fontSize10,
                                    Styles.lineHeight14,
                                    Styles.colorIronSideGrey,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  03 Jul 25
                                </Text>
                              </View>
                            </View>
                            <View style={[Styles.row]}>
                              <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                                <Icon
                                  name={'tick-circle-green'}
                                  size={CONSTANTS.Width20}
                                  color={COLORS.SEA_GREEN}
                                />
                                {/* <Image
                                  source={Images.circle_tick_icon}
                                  style={[Styles.height20, Styles.width20]}
                                /> */}

                                <Image
                                  source={Images.line_dotted}
                                  style={[Styles.height32, Styles.width1]}
                                />
                              </View>
                              <View>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight14,
                                    Styles.colorCynder,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  Order submitted to AMC
                                </Text>
                                <Text
                                  style={[
                                    Styles.fontSize10,
                                    Styles.lineHeight14,
                                    Styles.colorIronSideGrey,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  03 Jul 25
                                </Text>
                              </View>
                            </View>
                            <View style={[Styles.row]}>
                              <View style={[Styles.alignItemsCenter, Styles.marginRight8]}>
                                <Icon
                                  name={'tick-circle-green'}
                                  size={CONSTANTS.Width20}
                                  color={COLORS.SEA_GREEN}
                                />
                                {/* <Image
                                  source={Images.circle_tick_icon}
                                  style={[Styles.height20, Styles.width20]}
                                /> */}
                              </View>
                              <View>
                                <Text
                                  style={[
                                    Styles.fontSize12,
                                    Styles.lineHeight14,
                                    Styles.colorCynder,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  Units allocated
                                </Text>
                                <Text
                                  style={[
                                    Styles.fontSize10,
                                    Styles.lineHeight14,
                                    Styles.colorIronSideGrey,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  03 Jul 25
                                </Text>
                              </View>
                            </View>
                            {/* } */}
                          </View>
                        </View>
                      </>
                    )}
                  </>
                )}
              </View>

              {subOrderList == true && (
                <>
                  <View
                    style={[
                      Styles.rowCenter,
                      Styles.spaceBetween,
                      Styles.marginTop16,
                      Styles.marginBottom16,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.colorCynder,
                        Styles.rubikRegular,
                      ]}
                    >
                      Fund details
                    </Text>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}>
                      <Icon
                        name={'arrow'}
                        size={CONSTANTS.Width16}
                        color={COLORS.CYNDER}
                        style={[Styles.transForm180]}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={[Styles.marginBottom24]}>
                    <Accordion
                      activeSections={activeSections}
                      sections={ORDER_DETAIL}
                      initialNumToRender={10}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderHeader}
                      renderContent={() => null}
                    />
                  </View>
                </>
              )}
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default OrderDetail;
