/* File : sip-list.tsx
 * Description : sip list sip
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { Tabs } from '../../Components/Tabs';
import { FlatList } from 'react-native';
import { SwpCard } from '../../Components/Cards';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const TABS = [
  {
    id: 1,
    name: 'Active',
  },
  {
    id: 2,
    name: 'Paused',
  },
  {
    id: 3,
    name: 'Skipped',
  },
  {
    id: 4,
    name: 'Cancelled',
  },
];

const ACTIVE_SIP = [
  {
    id: 1,
    title: 'active',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Next SIP date',
    title_two_data: '01 Sep 2025',
  },
  {
    id: 2,
    title: 'active',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Next SIP date',
    title_two_data: '01 Sep 2025',
  },
  {
    id: 3,
    title: 'active',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Next SIP date',
    title_two_data: '01 Sep 2025',
  },
];

const PAUSED_SIP = [
  {
    id: 1,
    title: 'paused',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Paused on',
    title_two_data: '01 Sep 2025',
  },
  {
    id: 2,
    title: 'paused',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Paused on',
    title_two_data: '01 Sep 2025',
  },
];

const SKIPPED_SIP = [
  {
    id: 1,
    title: 'skipped',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Paused on',
    title_two_data: '01 Sep 2025',
  },
  {
    id: 2,
    title: 'skipped',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Paused on',
    title_two_data: '01 Sep 2025',
  },
];
const CANCELLED_SIP = [
  {
    id: 1,
    title: 'cancelled',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Cancelled on',
    title_two_data: '01 Sep 2025',
  },
  {
    id: 2,
    title: 'cancelled',
    name: 'Bandhan Small Cap Fund Direct Growth',
    image: Images.bandhan,
    title_one: 'SIP amount',
    title_one_data: '₹500',
    title_two: 'Cancelled on',

    title_two_data: '01 Sep 2025',
  },
];

const SIPList: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const route = useRoute();
  const [selectedTabId, setSelectedTabId] = useState<number>(
    route.params.selected_tab_id ? route.params.selected_tab_id : 1,
  );

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
  }

  //Function to handle the selected card
  const _handleSwpDetail = (type: number) => {
    if (type == 1) {
      navigation.navigate('track-sip-detail', { swp_data: ACTIVE_SIP });
    } else if (type == 2) {
      navigation.navigate('track-sip-detail', { swp_data: PAUSED_SIP });
    } else if (type == 3) {
      navigation.navigate('track-sip-detail', { swp_data: SKIPPED_SIP });
    } else {
      navigation.navigate('track-sip-detail', { swp_data: CANCELLED_SIP });
    }
  };

  //Function to cancel the swp
  const _handleCancel = () => {};

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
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
                Your SIPs
              </Text>
            </View>

            <View style={[Styles.marginTop16]}>
              <Tabs type={1} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
            </View>

            <View
              style={[
                Styles.height1,
                Styles.backgroundColorPureWhite,
                Styles.borderRadius8,
                Styles.marginHorizontalMinus16,
              ]}
            />

            <View style={[Styles.marginTop16]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                3 Active SWPs
              </Text>
              <View style={[Styles.marginTop12]}>
                {selectedTabId == 1 ? (
                  <FlatList
                    data={ACTIVE_SIP}
                    bounces={false}
                    overScrollMode="never"
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom12]} />}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => (
                      <SwpCard
                        active_type={1}
                        data={item}
                        onPressDetail={() => _handleSwpDetail(1)}
                        onCancel={() => _handleCancel()}
                      />
                    )}
                  />
                ) : selectedTabId == 2 ? (
                  <FlatList
                    data={PAUSED_SIP}
                    bounces={false}
                    overScrollMode="never"
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom12]} />}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => (
                      <SwpCard
                        data={item}
                        onPressDetail={() => _handleSwpDetail(2)}
                        onCancel={() => _handleCancel()}
                      />
                    )}
                  />
                ) : selectedTabId == 3 ? (
                  <FlatList
                    data={SKIPPED_SIP}
                    bounces={false}
                    overScrollMode="never"
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom12]} />}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => (
                      <SwpCard
                        data={item}
                        onPressDetail={() => _handleSwpDetail(3)}
                        onCancel={() => _handleCancel()}
                      />
                    )}
                  />
                ) : (
                  <FlatList
                    data={CANCELLED_SIP}
                    bounces={false}
                    overScrollMode="never"
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom12]} />}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => (
                      <SwpCard
                        data={item}
                        onPressDetail={() => _handleSwpDetail(4)}
                        onCancel={() => _handleCancel()}
                      />
                    )}
                  />
                )}
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default SIPList;
