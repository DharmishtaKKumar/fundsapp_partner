/* File : order-list.tsx
 * Description : order-list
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

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const ORDER_FILTER = [
  { id: 1, name: 'All' },
  { id: 2, name: 'Goals' },
  { id: 3, name: 'Funds' },
];
const ORDER_LIST = [
  {
    id: 1,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 2,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'LUMPSUM',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },

  {
    id: 3,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹4000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 4,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 5,
    image: Images.custom,
    name: 'Dream car',
    invest_type: 'LUMPSUM',
    date: '24 Jul 2025',
    amount: '₹7000',
    payment_status: 'Failed',
    order_status: 'Success',
  },
  {
    id: 6,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '14 Jul 2025',
    amount: '₹5000',
    payment_status: 'Failed',
    order_status: 'Failed',
  },

  {
    id: 7,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'In-Progress',
    order_status: 'Success',
  },
  {
    id: 8,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 9,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'LUMPSUM',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'In-Progress',
    order_status: 'Failed',
  },
];

ORDER_FILTERS = [
  {
    id: 1,
    key: 'order_type',
    title: 'Order type',
    filters: [
      {
        id: 1,
        name: 'SIP',
      },
      {
        id: 2,
        name: 'Lumpsum',
      },
      {
        id: 3,
        name: 'Withdrawal',
      },
      {
        id: 4,
        name: 'SWP',
      },
    ],
  },
  {
    id: 2,
    key: 'order_status',
    title: 'Order status',
    filters: [
      {
        id: 1,
        name: 'Completed',
      },
      {
        id: 2,
        name: 'Partially completed',
      },
      {
        id: 3,
        name: 'Pending',
      },
      {
        id: 4,
        name: 'Failed',
      },
    ],
  },
  {
    id: 3,
    key: 'date_range',
    title: 'Date range',
    filters: [
      {
        id: 1,
        name: 'All',
      },
      {
        id: 2,
        name: 'Last 3 months',
      },
      {
        id: 3,
        name: 'Last 6 months',
      },
      {
        id: 4,
        name: 'Last 1 year',
      },
      {
        id: 5,
        name: 'Custom',
      },
    ],
  },
];

const OrderList: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [selectedFilterId, setSelectedFilterId] = useState<number>(1);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };
  //Function to handle the fund filter
  const _handleFilter = () => {
    navigation.navigate('fund-filters', {
      filters: ORDER_FILTERS,
    });
  };

  //Function to handle the order detail
  const _handleOrderDetail = () => {
    navigation.navigate('order-detail', {
      sub_order_list: true,
    });
  };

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
                  Order
                </Text>
              </View>

              <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                <View style={[Styles.rowCenter, Styles.paddingTop16]}>
                  {ORDER_FILTER.map((item, index) => {
                    return (
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        key={index}
                        style={[
                          Styles.marginRight8,
                          Styles.borderWidth1,
                          Styles.borderRadius32,
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical8,
                          item.id == selectedFilterId
                            ? [
                                Styles.backgroundColorLightLavendar_OPACITY30,
                                Styles.borderColorPrimary,
                              ]
                            : [Styles.borderColorWhite, Styles.backgroundColorGreyOpacity10],
                        ]}
                        onPress={() => setSelectedFilterId(item.id)}
                      >
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.colorCynder,
                            Styles.rubikRegular,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={() => _handleFilter()}
                >
                  <Icon
                    name={'filter'}
                    size={CONSTANTS.Width17}
                    color={COLORS.CYNDER}
                    style={[Styles.paddingTop12, Styles.marginRight4]}
                  />
                </TouchableOpacity>
              </View>

              <View style={[Styles.marginBottom24, Styles.paddingTop8]}>
                <FlatList
                  data={ORDER_LIST}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => {
                    return (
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
                              source={item.image}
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
                                {item.name}
                              </Text>
                            </View>
                          </View>
                          <View style={[Styles.rowCenter]}>
                            <View
                              style={[
                                Styles.paddingVertical4,
                                Styles.paddingHorizontal8,
                                Styles.marginRight4,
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
                                {item.invest_type}
                              </Text>
                            </View>
                            <TouchableOpacity
                              activeOpacity={CONSTANTS.activeOpacity}
                              onPress={() => _handleOrderDetail()}
                            >
                              <Icon
                                name={'arrow-left'}
                                size={CONSTANTS.Width16}
                                color={COLORS.PRIMARY_COLOR}
                                style={[Styles.transForm180]}
                              />
                            </TouchableOpacity>
                          </View>
                        </View>
                        <View style={[Styles.spaceBetween, Styles.row]}>
                          <OrderInfo title={'Date'} value={item.date} />
                          <OrderInfo title={'Amount'} value={item.amount} end={true} />
                        </View>

                        <View style={[Styles.spaceBetween, Styles.row]}>
                          <OrderInfo
                            title={'Payment status'}
                            status={true}
                            value={item.payment_status}
                          />
                          <OrderInfo
                            title={'Order status'}
                            status={true}
                            value={item.order_status}
                            end={true}
                          />
                        </View>
                      </View>
                    );
                  }}
                />
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default OrderList;
