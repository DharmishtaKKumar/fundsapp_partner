/* File : track-swp-detail.tsx
 * Description : swp track detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, StatusBar, ImageBackground, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { Image } from 'react-native';
import { ModifySwpModal, PauseSwpModal } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const ORDER_HISTORY = [
  {
    id: 1,
    name: '4th withdrawal',
    date: '01 Aug 2025',
  },
  {
    id: 2,
    name: '3rd withdrawal',
    date: '02 Aug 2025',
  },
  {
    id: 3,
    name: '2nd withdrawal',
    date: '06 Aug 2025',
  },
  {
    id: 4,
    name: '1st withdrawal',
    date: '09 Aug 2025',
  },
];

const PAUSE_DATA = [
  {
    id: 1,
    name: '1 Month',
    sub_name: 'Next payment will be on Oct 1',
  },
  {
    id: 2,
    name: '2 Months',
    sub_name: 'Next payment will be on Oct 1',
  },
  {
    id: 3,
    name: '3 Month',
    sub_name: 'Next payment will be on Oct 1',
  },
];
const TrackSwpDetail: React.FC = () => {
  const route = useRoute();

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [data, setData] = useState<any>(route.params.swp_data);
  const [dataTitle, setDataTitle] = useState<string>('');
  const [modifySwpModalStatus, setModifySwpModalStatus] = useState<boolean>(false);
  const [pauseModalStatus, setPauseModalStatus] = useState<boolean>(false);

  useEffect(() => {
    console.log('route.params.swp_data:, route.params.swp_data', route.params.swp_data);

    setData(route.params.swp_data);
  }, [route.params.swp_data]);

  useEffect(() => {
    const title_data = [...new Set(data.map((item) => item.title))];
    setDataTitle(title_data);
  }, [route.params.swp_data]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle tab
  function _handleEditSwp() {
    setModifySwpModalStatus(true);
  }
  //Function to handle the modal action
  const _handleModalTouch = (type: number) => {
    if (type == 1) {
      setModifySwpModalStatus(false);
    } else if (type == 2) {
      setModifySwpModalStatus(false);
      setPauseModalStatus(true);
      //   navigation.goBack();
    } else if (type == 3) {
      setModifySwpModalStatus(false);
      navigation.navigate('swp-list', {
        selected_tab_id: 3,
      });
    }
  };

  //Function to handle the primary button of pause
  const _handlePause = () => {
    setPauseModalStatus(false);
    navigation.navigate('swp-list', { selected_tab_id: 2 });
  };
  //Function to cancel the swp
  const _handleCancel = () => {};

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
                <View style={[Styles.flexOne, Styles.rowCenter]}>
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
                    SWP details
                  </Text>
                </View>

                {dataTitle != 'cancelled' && (
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[
                      Styles.rowCenter,
                      Styles.alignItemsCenter,
                      Styles.borderWidth1,
                      Styles.borderRadius32,
                      Styles.borderColorDarkPrimary,
                      Styles.paddingVertical4,
                      Styles.Width95,
                      Styles.paddingHorizontal8,
                    ]}
                    onPress={() => _handleEditSwp()}
                  >
                    <Icon
                      name={'edit-without-line'}
                      size={CONSTANTS.Width17}
                      color={COLORS.DARK_PRIMARY}
                      style={[Styles.marginRight4]}
                    />
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorDarkPrimary,
                        Styles.rubikMedium,
                      ]}
                    >
                      Modify SWP
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <View
                style={[
                  Styles.marginBottom16,
                  Styles.padding12,
                  Styles.spaceBetween,
                  Styles.borderWidth1,
                  Styles.borderRadius12,
                  Styles.borderColorWhite,
                  Styles.backgroundColorWhiteOpacity70,
                ]}
              >
                <View style={[Styles.row]}>
                  <Image
                    source={Images.bandhan}
                    resizeMode={'contain'}
                    style={[Styles.heightWidth24, Styles.marginRight8]}
                  />
                  <View>
                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikMedium,
                          Styles.colorCynder,
                          Styles.width268,
                        ]}
                      >
                        Bandhan Small Cap Fund Direct Growth
                      </Text>
                    </View>

                    <View
                      style={[
                        Styles.paddingHorizontal8,
                        Styles.paddingVertical2,
                        dataTitle == 'active'
                          ? Styles.backgroundColorSeaGreen
                          : dataTitle == 'paused'
                          ? Styles.backgroundColorSunRay
                          : Styles.backgroundColorCedarRed,
                        Styles.borderRadius24,
                        Styles.flexOne,
                        Styles.alignSelfFlexStart,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.rubikSemibold,
                          Styles.colorPureWhite,
                          Styles.textAlignCenter,
                        ]}
                      >
                        {dataTitle == 'active'
                          ? 'ACTIVE'
                          : dataTitle == 'paused'
                          ? 'PASUED'
                          : 'CANCELLED'}
                      </Text>
                    </View>

                    <View style={[Styles.marginTop8, Styles.row]}>
                      <View style={[Styles.flexOne]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          SWP amount
                        </Text>
                        <Text
                          style={[
                            Styles.paddingTop6,
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          ₹100
                        </Text>
                      </View>

                      <View style={[Styles.justifyFlexEnd]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          {dataTitle == 'cancelled' ? 'Completed SWPs' : 'No. of installments'}
                        </Text>
                        <Text
                          style={[
                            Styles.paddingTop6,
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                            Styles.alignSelfFlexEnd,
                          ]}
                        >
                          {dataTitle != 'cancelled' ? '10' : '10/12'}
                        </Text>
                      </View>
                    </View>

                    <View style={[Styles.marginTop8, Styles.row]}>
                      {dataTitle != 'active' && (
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.rubikRegular,
                              Styles.colorIronSideGrey,
                            ]}
                          >
                            Paused on
                          </Text>
                          <Text
                            style={[
                              Styles.paddingTop6,
                              Styles.fontSize14,
                              Styles.lineHeight20,
                              Styles.rubikRegular,
                              Styles.colorCynder,
                            ]}
                          >
                            01 Sept 2025
                          </Text>
                        </View>
                      )}

                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleCancel()}
                        style={[
                          Styles.borderWidth1,
                          Styles.borderColorDarkPrimary,
                          Styles.borderRadius32,
                          Styles.marginTop12,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.rubikMedium,
                            Styles.colorDarkPrimary,
                            Styles.alignSelfCenter,
                            Styles.paddingHorizontal8,
                            Styles.paddingVertical9,
                          ]}
                        >
                          {dataTitle == 'active' ? 'Cancel' : 'Restart SWP'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>

              {dataTitle == 'active' && (
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorCynder,
                    Styles.rubikRegular,
                  ]}
                >
                  Upcoming SWP
                </Text>
              )}

              <View style={[Styles.marginTop6, Styles.row]}>
                <Icon
                  name={'calendar-square'}
                  size={CONSTANTS.Width24}
                  style={[Styles.marginRight6]}
                  color={COLORS.BLACK}
                />
                <View>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorCynder,
                      Styles.rubikMedium,
                    ]}
                  >
                    5th withdrawal
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorCynder,
                      Styles.rubikRegular,
                    ]}
                  >
                    01 Sept 2025
                  </Text>
                </View>
              </View>

              <View
                style={[
                  Styles.height1,
                  Styles.backgroundColorPureWhite,
                  Styles.marginVertical16,
                  Styles.marginHorizontalMinus16,
                ]}
              />

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                Order history
              </Text>

              <View style={[Styles.marginTop8]}>
                {ORDER_HISTORY.map((item, index) => {
                  return (
                    <View key={index} style={[Styles.row, Styles.marginBottom16]}>
                      <Icon
                        name={'tick-circle-green'}
                        size={CONSTANTS.Width24}
                        color={COLORS.SEA_GREEN}
                        style={[Styles.marginRight4]}
                      />
                      <View style={[Styles.marginLeft4]}>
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
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorCynder,
                            Styles.rubikRegular,
                          ]}
                        >
                          {item.date}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
      {modifySwpModalStatus && (
        <ModifySwpModal
          show={modifySwpModalStatus}
          onClose={() => setModifySwpModalStatus(false)}
          onEdit={(type) => _handleModalTouch(type)}
        />
      )}

      {pauseModalStatus && (
        <PauseSwpModal
          show={pauseModalStatus}
          data={PAUSE_DATA}
          onClose={() => setPauseModalStatus(false)}
          onPress={() => _handlePause()}
        />
      )}
    </SafeAreaView>
  );
};

export default TrackSwpDetail;
