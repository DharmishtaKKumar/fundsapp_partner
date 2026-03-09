/* File : tickets.tsx
 * Description : tickets
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import { _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../../Components/Buttons';

const FILTER_ITEMS = [
  {
    id: 1,
    name: 'All',
  },
  {
    id: 2,
    name: 'Active',
  },
  {
    id: 3,
    name: 'Closed',
  },
];

TICKET_LIST = [
  {
    id: 1,
    ticket_number: '#FA1345',
    status_name: 'Active',
    status: 'Active query',
    subject: 'Incorrect portfolio display',
    issued_date: '04 Jul 2025, 14:33 PM',
    last_date: '05 Jul 2025, 18:54 PM',
  },
  {
    id: 2,
    ticket_number: '#FA162416121',
    status_name: 'Closed',
    status: 'Closed',
    subject: 'Incorrect portfolio display',
    issued_date: '04 Jul 2025, 14:33 PM',
    last_date: '05 Jul 2025, 18:54 PM',
  },
];
export default function Tickets(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [selectedFilterId, setSelectedFilterId] = useState<number>(1);
  const [selectedFilterName, setSelectedFilterName] = useState<number>(1);
  const [ticketList, setTicketList] = useState<any[]>([]);

  useEffect(() => {
    const filtered_ticket_list = TICKET_LIST.filter(
      (item) => item.status_name == selectedFilterName,
    );
    setTicketList(filtered_ticket_list);
  }, [selectedFilterId]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the filter
  const _handleSelectFilter = (item: object) => {
    setSelectedFilterId(item.id);
    setSelectedFilterName(item.name);
  };

  //Function to handle the ticket detail
  const _handleTicketDetail = () => {
    navigation.navigate('ticket-detail');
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
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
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
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Tickets
                </Text>
              </View>

              <View style={[Styles.marginBottom16]}>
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
                        onPress={() => _handleSelectFilter(item)}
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
                data={ticketList.length != 0 ? ticketList : TICKET_LIST}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                style={[Styles.flexGrowOne]}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item, index }) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      key={index}
                      style={[
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.padding12,
                        Styles.marginBottom12,
                      ]}
                      onPress={() => _handleTicketDetail()}
                    >
                      <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                        <View>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.rubikRegular,
                              Styles.colorIronSideGrey,
                            ]}
                          >
                            Ticket ID
                          </Text>
                          <Text
                            style={[
                              Styles.fontSize18,
                              Styles.lineHeight20,
                              Styles.rubikSemibold,
                              Styles.colorCynder,
                            ]}
                          >
                            {item.ticket_number}
                          </Text>
                        </View>
                        <View
                          style={[
                            item.status == 'Active query'
                              ? Styles.backgroundColorChineseGreen
                              : Styles.backgroundColorAntiqueWhite,
                            Styles.borderRadius4,
                            Styles.padding4,
                          ]}
                        >
                          <Text
                            style={[
                              Styles.fontSize10,
                              Styles.lineHeight12,
                              Styles.rubikRegular,
                              item.status == 'Active query'
                                ? Styles.colorSeaGreen
                                : Styles.colorCedarRed,
                            ]}
                          >
                            {item.status}
                          </Text>
                        </View>
                      </View>

                      <View style={[Styles.paddingTop12]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          Subject
                        </Text>

                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          {item.subject}
                        </Text>
                      </View>
                      <View style={[Styles.paddingTop12]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          Date
                        </Text>

                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          {item.issued_date}
                        </Text>
                      </View>
                      <View style={[Styles.paddingTop12]}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorIronSideGrey,
                          ]}
                        >
                          Last Updated
                        </Text>

                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          {item.last_date}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </ScrollView>

          <View style={[Styles.padding16]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => navigation.navigate('raise-ticket')}
              label={'Raise a ticket'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default Tickets;
