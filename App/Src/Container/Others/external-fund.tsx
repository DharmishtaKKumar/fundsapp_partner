/* File : external-fund.tsx
 * Description : external fund
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';
import { PortfolioInvested } from '../../Components/Cards';
import { FlatList } from 'react-native';
import { OrderSuccessModal, OtpInputTextModal } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;
const FILTER_ITEMS = [
  {
    id: 1,
    name: 'Absolute returns',
  },
  {
    id: 2,
    name: 'XIRR',
  },
  {
    id: 3,
    name: '1 day change',
  },
];

const FUNDS_LIST = [
  {
    id: 1,
    fund_type: 'GOAL',
    image: Images.house,
    name: 'Dream House',
    invested: '₹1 L',
    current: '₹14,814.90',
    absolute_returns: '+0.54%',
    xirr: '+40.89%',
    one_day_change: '+19.9(+9.90)',
  },
  {
    id: 2,
    fund_type: 'FUND',
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    invested: '₹1,000',
    other: 'SIP',
    current: '₹24,814.90',
    absolute_returns: '+2.54%',
    xirr: '+40.89%',
    one_day_change: '+29.9(+9.90)',
  },
];

const ExternalFund: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [selectedFilterId, setSelectedFilterId] = useState<number>(1);
  const [OtpInputTextStatus, setOtpInputTextStatus] = useState<boolean>(false);
  const [linkingSuccessModal, setLinkingSuccessModal] = useState<boolean>(false);
  const [isFetched, setIsFetched] = useState<boolean>(false);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Handle to refresh the investment
  const _handleRefreshInvest = () => {
    setOtpInputTextStatus(true);
  };

  //Function to handle the filter
  const _handleSelectFilter = (id: number) => {
    setSelectedFilterId(id);
  };

  // handling fund
  const _handleFund = (id: number) => {
    console.log('id :', id);
  };

  //Function to handle the portfolio withdraw
  const _handleWithdrawDetail = () => {
    navigation.navigate('withdraw-detail', {
      goalType: 'Fund',
    });
  };

  //Function to handle the portfolio detail
  const _handlePortfolioDetail = (id: string) => {
    navigation.navigate('fund-details', { id: id });
  };

  //Function to handle the portfolio invest more
  const _handleInvestMore = (goal_type: string) => {
    navigation.navigate('invest', {
      goalType: goal_type,
      invest_more_flow: 'invest-more',
    });
  };

  //Function to handle the success otp modal
  const _handleSuccessOtpModal = () => {
    setOtpInputTextStatus(false);
    setLinkingSuccessModal(true);
  };

  //Function to handle the success modal
  const _handleSuccessLinkModal = () => {
    setLinkingSuccessModal(false);
    setIsFetched(true);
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
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom12]}>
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
                  Manage external investment
                </Text>
              </View>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius32,
                  Styles.padding24,
                  Styles.backgroundColorWhiteOpacity50,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight18,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Your External Portfolio Value
                </Text>

                <Text
                  style={[
                    Styles.fontSize24,
                    Styles.lineHeight32,
                    Styles.rubikSemibold,
                    Styles.colorCynder,
                    Styles.paddingTop8,
                  ]}
                >
                  ₹ 100
                </Text>

                <View style={[Styles.row, Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    1 day change:
                  </Text>
                  <Icon
                    name="increase-arrow"
                    size={CONSTANTS.Width16}
                    color={COLORS.SEA_GREEN}
                    style={[Styles.marginLeft6, Styles.marginTop4, Styles.justifyFlexEnd]}
                  />

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorSeaGreen,
                    ]}
                  >
                    +1,230.10 (+24.86%)
                  </Text>
                </View>

                <View
                  style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginVertical8]}
                />

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Invested
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹100
                  </Text>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Total Returns
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorCynder,
                    ]}
                  >
                    +₹0.00(0.0%)
                  </Text>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Absolute Returns
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorCedarRed,
                    ]}
                  >
                    -₹0.17 (0.17%)
                  </Text>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    XIRR Returns
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorCynder,
                    ]}
                  >
                    NA
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleRefreshInvest()}
                style={[
                  Styles.marginTop8,
                  Styles.marginBottom20,
                  Styles.alignSelfCenter,
                  Styles.width212,
                  Styles.rowCenter,
                  Styles.borderWidth1,
                  Styles.borderColorPrimary,
                  Styles.backgroundColorPrimaryOpacity30,
                  Styles.borderRadius12,
                  Styles.paddingHorizontal8,
                  Styles.paddingVertical6,
                ]}
              >
                <Icon
                  name="refresh"
                  size={CONSTANTS.Width24}
                  color={COLORS.CYNDER}
                  style={[Styles.marginRight6]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Refresh external investment
                </Text>
              </TouchableOpacity>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Linked mutual funds
              </Text>

              <View style={[Styles.marginVertical16]}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[Styles.rowCenter]}
                >
                  {FILTER_ITEMS.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.borderWidth1,
                          item.id == selectedFilterId
                            ? Styles.borderColorPrimary
                            : Styles.borderColorWhite,
                          item.id == selectedFilterId
                            ? Styles.backgroundColorLightLavendar
                            : Styles.backgroundColorWhiteOpacity70,
                          Styles.marginRight8,
                          Styles.paddingVertical8,
                          Styles.paddingHorizontal16,
                          Styles.borderRadius32,
                        ]}
                        onPress={() => _handleSelectFilter(item.id)}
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
                </ScrollView>
              </View>

              <FlatList
                data={FUNDS_LIST}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => (
                  <PortfolioInvested
                    data={item}
                    onPress={() => _handleFund(item.id)}
                    type={2}
                    selected_filter={selectedFilterId}
                    onPressWithdraw={() => _handleWithdrawDetail(item.fund_type)}
                    onPressDetail={() => _handlePortfolioDetail(item.id)}
                    onPressInvestmore={() => _handleInvestMore(item.fund_type)}
                  />
                )}
              />
              {isFetched == true && (
                <View
                  style={[
                    Styles.backgroundColorSeaGreen,
                    Styles.marginTop16,
                    Styles.borderRadius8,
                    Styles.padding8,
                    Styles.rowCenter,
                    Styles.spaceBetween,
                  ]}
                >
                  <View style={[Styles.rowCenter]}>
                    <Icon
                      name="mf"
                      size={CONSTANTS.Width16}
                      color={COLORS.PURE_WHITE}
                      style={[Styles.marginRight4]}
                    />
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorPureWhite,
                        Styles.rubikRegular,
                      ]}
                    >
                      Mutual fund fetched successfully
                    </Text>
                  </View>

                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => setIsFetched(false)}
                  >
                    <Icon
                      name={'close'}
                      size={CONSTANTS.Width12}
                      color={COLORS.PURE_WHITE}
                      style={[Styles.alignSelfCenter]}
                    />
                  </TouchableOpacity>
                </View>
              )}

              <View
                style={[
                  Styles.row,
                  Styles.backgroundColorLavendarLightish,
                  Styles.marginTop56,
                  Styles.marginHorizontalMinus16,
                  Styles.paddingHorizontal16,
                  Styles.paddingVertical8,
                  Styles.marginBottom8,
                ]}
              >
                <Icon
                  name="info"
                  size={CONSTANTS.Width16}
                  color={COLORS.IRONSIDE_GREY}
                  style={[Styles.marginRight8]}
                />
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.rubikRegular,
                    Styles.width270,
                  ]}
                >
                  This is an external investment, so redemption is not available. You can still
                  track it on FundsApp.
                </Text>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>

      {OtpInputTextStatus && (
        <OtpInputTextModal
          button_label={'Verify'}
          show={OtpInputTextStatus}
          sub_content={true}
          onClose={() => setOtpInputTextStatus(false)}
          onSubmit={() => _handleSuccessOtpModal()}
        />
      )}

      {linkingSuccessModal && (
        <OrderSuccessModal
          show={linkingSuccessModal}
          btnType={1}
          image_type={3}
          content={'Linking your Mutual Funds'}
          message={'We are working on it & checking your details.This wont take long, stay tuned!'}
          label="Dismiss"
          onClose={() => setLinkingSuccessModal(false)}
          onPress={() => _handleSuccessLinkModal()}
        />
      )}
    </SafeAreaView>
  );
};

export default ExternalFund;
