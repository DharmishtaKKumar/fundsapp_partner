/* File :add-nominee.tsx
 * Description : add-nominee
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const NOMINEE_OPTION = [
  {
    id: 1,
    name: 'Yes, add nominee',
  },
  {
    id: 2,
    name: 'No, I will do this later',
  },
];

const NOMINEE_DETAILS = [
  {
    id: 1,
    name: 'Eva',
    last_name: 'Quintana',
    relation_id: 2,
    relation_name: 'Mother',
    date_of_birth: '05/06/2024',
    allocation: '40',
    mobile_number: '8506600485',
    email_id: 'linaqunitana@gmail.com',
    document_id: 1,
    document_name: 'Aadhaar',
    document_number: '1234',
    address_line_1: 'House No. 42, 2nd Cross, 5th Main Road',
    address_line_2: 'Indiranagar 2nd Stage',
    pincode: '560038',
    state: 'Karnataka',
    city_name: 'Bengaluru',
    city_id: 2,
  },
  {
    id: 2,
    name: 'Quintana',
    last_name: 'Eva',
    relation_id: 5,
    relation_name: 'Son',
    date_of_birth: '05/06/2024',
    allocation: '40',
    mobile_number: '9006600485',
    email_id: 'linaqunitana@gmail.com',
    document_id: 2,
    document_name: 'PAN number',
    document_number: 'KGKPK1234K',
    address_line_1: 'House No. 42, 2nd Cross, 5th Main Road',
    address_line_2: 'Indiranagar 2nd Stage',
    pincode: '560038',
    state: 'Karnataka',
    city_name: 'Bengaluru',
    city_id: 2,
  },
  {
    id: 3,
    name: 'Eva',
    last_name: 'Eva',
    relation_id: 2,
    relation_name: 'Mother',
    date_of_birth: '05/06/2024',
    allocation: '20',
    mobile_number: '8506600489',
    email_id: 'linaqunitana@gmail.com',
    document_name: 'PAN number',
    document_number: 'KGKPK1234K',
    address_line_1: 'House No. 42, 2nd Cross, 5th Main Road',
    address_line_2: 'Indiranagar 2nd Stage',
    pincode: '560038',
    state: 'Karnataka',
    city_name: 'Bengaluru',
    city_id: 2,
  },
];

const AddNominee: React.FC = () => {
  const route = useRoute<RouteType>();

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [updatedNomineeDetails, setUpdatedNomineeDetails] = useState(NOMINEE_DETAILS);
  const [selectedNomineeId, setSelectedNomineeId] = useState<number>(null);
  const [isNomineeAvailable, setIsNomineeAvailable] = useState<string>(
    route?.params?.nominee_id_number,
  );
  const [isManageNominee, setIsManageNominee] = useState<boolean>(route.params.manage_nominee);

  useEffect(() => {
    setIsManageNominee(route.params.manage_nominee);
    setIsNomineeAvailable(route?.params?.nominee_id_number);
  }, [route?.params?.nominee_id_number, route.params.manage_nominee]);

  const total_allocation = updatedNomineeDetails.reduce(
    (sum, item) => sum + Number(item.allocation || 0),
    0,
  );

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the select nominee option
  const _handleSelectNominee = (id: number) => {
    setSelectedNomineeId(id);
  };

  //Function to handle the nominee detail
  const _handleNomineeDetail = (id: number) => {
    const selected_nominee = NOMINEE_DETAILS.filter((item) => item.id == id);
    navigation.navigate('edit-nominee', {
      nominee_detail: selected_nominee[0],
    });
  };

  //Function to handle the delete nominee
  const _handleDeleteNominee = (id: number) => {
    setUpdatedNomineeDetails((prev) => prev.filter((item) => item.id !== id));
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    setApiLoading(true);
    if (selectedNomineeId == 1) {
      setTimeout(() => {
        setApiLoading(false);
        navigation.navigate('nominee-details');
      }, 300);
    } else {
      setTimeout(() => {
        setApiLoading(false);
        navigation.navigate('kyc-steps', { current_step: 5 });
      }, 300);
    }
  }

  //Function to handle add nominee
  const _handleAddNominee = () => {
    navigation.navigate('nominee-details');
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
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
              {isManageNominee == true ? (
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
                    Nominees
                  </Text>
                </View>
              ) : (
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.spaceBetween,
                    Styles.marginTop16,
                    Styles.marginBottom16,
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={_goBack}
                    hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  >
                    <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                  </TouchableOpacity>
                  <View
                    style={[
                      Styles.borderWidth1,
                      Styles.borderColorAmericanSilver,
                      Styles.padding6,
                      Styles.borderRadius40,
                    ]}
                  >
                    <Icon
                      name={'question-info'}
                      size={CONSTANTS.Width19}
                      color={COLORS.BLACK}
                      style={[Styles.alignItemsCenter]}
                    />
                  </View>
                </View>
              )}

              {isManageNominee == false && (
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Do you want to add a nominee?
                </Text>
              )}

              <View style={[Styles.paddingTop4]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {isManageNominee == true
                    ? 'You can add up to 3 nominee to your account'
                    : 'Your portfolio passes to nominee if needed'}
                </Text>
              </View>

              {isNomineeAvailable == null ? (
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.backgroundColorWhiteOpacity30,
                    Styles.marginTop16,
                    Styles.padding16,
                    Styles.borderRadius12,
                  ]}
                >
                  {NOMINEE_OPTION.map((item, index) => {
                    return (
                      <View key={index}>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          style={[Styles.rowCenter, Styles.spaceBetween]}
                          onPress={() => _handleSelectNominee(item.id)}
                        >
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.lineHeight20,
                              Styles.rubikRegular,
                              Styles.colorCynder,
                            ]}
                          >
                            {item.name}
                          </Text>
                          <Icon
                            name={
                              selectedNomineeId == item.id
                                ? 'selected-circle'
                                : 'un-selected-circle'
                            }
                            size={CONSTANTS.Width20}
                            color={
                              selectedNomineeId == item.id ? COLORS.PRIMARY_COLOR : COLORS.BLACK
                            }
                            style={[Styles.marginRight4]}
                          />
                        </TouchableOpacity>
                        {index !== NOMINEE_OPTION.length - 1 && (
                          <View
                            style={[
                              Styles.height1,
                              Styles.backgroundColorDarkIronColor,
                              Styles.marginVertical12,
                            ]}
                          />
                        )}
                      </View>
                    );
                  })}
                </View>
              ) : (
                <View style={[Styles.paddingTop16]}>
                  {isManageNominee == false && (
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Added nominee
                    </Text>
                  )}

                  <View style={[]}>
                    {updatedNomineeDetails.map((item, index) => {
                      return (
                        <View
                          key={index}
                          style={[
                            isManageNominee != true && [Styles.marginTop16],
                            Styles.borderWidth1,
                            Styles.borderRadius12,
                            Styles.borderColorWhite,
                            Styles.backgroundColorGreyOpacity10,
                            Styles.padding16,
                            Styles.marginBottom24,
                          ]}
                        >
                          <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                            <Text
                              style={[
                                Styles.fontSize10,
                                Styles.lineHeight12,
                                Styles.colorPrimary,
                                Styles.rubikRegular,
                                Styles.paddingLeft26,
                              ]}
                            >
                              {item.allocation}% ALLOCATION
                            </Text>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              onPress={() => _handleNomineeDetail(item.id)}
                              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                              style={[Styles.transForm180]}
                            >
                              <Icon
                                name={'arrow-left'}
                                size={CONSTANTS.Width16}
                                color={COLORS.PRIMARY_COLOR}
                              />
                            </TouchableOpacity>
                          </View>
                          <View style={[Styles.row, Styles.spaceBetween]}>
                            <View style={[Styles.rowCenter]}>
                              <Icon
                                name={'account-tick'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK}
                              />

                              <View style={[Styles.marginLeft6, Styles.paddingTop6]}>
                                <Text
                                  style={[
                                    Styles.fontSize14,
                                    Styles.lineHeight16,
                                    Styles.colorCynder,
                                    Styles.rubikRegular,
                                  ]}
                                >
                                  {item.name}
                                </Text>
                                <View style={[Styles.rowCenter, Styles.paddingTop6]}>
                                  <Text
                                    style={[
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.rubikRegular,
                                      Styles.colorIronSideGrey,
                                    ]}
                                  >
                                    {item.relation_name}{' '}
                                  </Text>
                                  <View
                                    style={[
                                      Styles.heightWidth6,
                                      Styles.backgroundColorGainsboro,
                                      Styles.marginLeft1,
                                      Styles.marginRight2,
                                      Styles.borderRadius10,
                                    ]}
                                  />
                                  <Text
                                    style={[
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.rubikRegular,
                                      Styles.colorIronSideGrey,
                                    ]}
                                  >
                                    {' '}
                                    {item.date_of_birth}
                                  </Text>
                                </View>
                              </View>
                            </View>
                            <TouchableOpacity
                              activeOpacity={CONSTANTS.activeOpacity}
                              onPress={() => _handleDeleteNominee(item.id)}
                              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                              style={[Styles.alignSelfFlexEnd]}
                            >
                              <Icon
                                name={'delete-basket'}
                                size={CONSTANTS.Width16}
                                color={COLORS.BLACK}
                              />
                            </TouchableOpacity>
                          </View>
                        </View>
                      );
                    })}
                  </View>

                  {total_allocation < 100 && (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[Styles.rowCenter, Styles.alignSelfCenter]}
                      onPress={() => _handleAddNominee()}
                    >
                      <Icon
                        name={'add-circle'}
                        size={CONSTANTS.Width24}
                        color={COLORS.DARK_PRIMARY}
                        style={[Styles.marginRight4]}
                      />
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.rubikRegular,
                          Styles.colorDarkPrimary,
                        ]}
                      >
                        Add another
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </ScrollView>

          {isManageNominee == false &&
            (selectedNomineeId != null || isNomineeAvailable != null) && (
              <View
                style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}
              >
                <PrimaryButton
                  loading={apiLoading}
                  type={2}
                  disabled={false}
                  onPress={() => _handlePrimaryButton()}
                  label={'Continue'}
                />
              </View>
            )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default AddNominee;
