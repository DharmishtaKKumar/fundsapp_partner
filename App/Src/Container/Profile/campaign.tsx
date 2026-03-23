/* File :campains.tsx
 * Description : campaigns screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab, Tabs } from '../../Components/Tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

const TABS = [
  {
    id: 1,
    name: 'WhatsApp',
  },
  {
    id: 2,
    name: 'SMS',
  },
];

const CAMPAIGN_DATA = [
  {
    id: 1,
    name: 'NFO launch brochure',
    image: Images.investment,
  },
  {
    id: 2,
    name: 'Market insights',
    image: Images.investment,
  },
  {
    id: 3,
    name: 'New product brochure',
    image: Images.investment,
  },
  {
    id: 4,
    name: 'Market insights',
    image: Images.investment,
  },
];

const SMS_DATA = [
  {
    id: 1,
    title: 'SIP Promotion Campaign',
    message:
      'Secure your future with small, disciplined investments. Start your SIP today in top-performing mutual funds. Visit: https://fundsapp.in/sip-planner',
  },
  {
    id: 2,
    title: 'SIP Promotion Campaign',
    message:
      'Secure your future with small, disciplined investments. Start your SIP today in top-performing mutual funds. Visit: https://fundsapp.in/sip-planner',
  },
  {
    id: 3,
    title: 'SIP Promotion Campaign',
    message:
      'Secure your future with small, disciplined investments. Start your SIP today in top-performing mutual funds. Visit: https://fundsapp.in/sip-planner',
  },
  {
    id: 4,
    title: 'SIP Promotion Campaign',
    message:
      'Secure your future with small, disciplined investments. Start your SIP today in top-performing mutual funds. Visit: https://fundsapp.in/sip-planner',
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'campaign-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Campaigns: React.FC = () => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // usestate variables
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [data, setData] = useState<any>(CAMPAIGN_DATA);

  // Function - handle tab select
  const _handleTabs = (id: number) => {
    setSelectedTabId(id);
    if (id == 1) {
      setData(CAMPAIGN_DATA);
    } else {
      setData(SMS_DATA);
    }
  };

  const _handleView = () => {
    navigation.navigate('campaign-details');
  };

  // INLINE component - campaig card
  const CampaignCard = (props: any) => {
    return (
      <View
        style={[
          Styles.width328,
          Styles.padding6,
          Styles.backgroundColorWhiteOpacity43,
          Styles.borderRadius12,
          Styles.borderWidth1,
          Styles.borderColorWhite,
        ]}
      >
        {selectedTabId == 1 ? (
          <View>
            <View
              style={[
                Styles.center,
                Styles.height83,
                Styles.backgroundColorMintGreen,
                Styles.borderRadius12,
                Styles.marginBottom8,
              ]}
            >
              <Image
                source={props?.data?.image}
                style={[Styles.width108, Styles.height72]}
                resizeMode="contain"
              />
            </View>
            <View style={[Styles.rowSpaceCenter]}>
              <Text
                style={[
                  Styles.rubicMedium,
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.colorCynder,
                ]}
              >
                {props?.data?.name}
              </Text>
              <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={_handleView}>
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  View
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View>
            <Text
              style={[
                Styles.rubicMedium,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorCynder,
                Styles.marginBottom4,
              ]}
            >
              {props?.data?.title}
            </Text>
            <Text
              style={[
                Styles.rubicRegualr,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorCynder,
                Styles.marginBottom8,
              ]}
            >
              {props?.data?.message}
            </Text>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[Styles.alignSelfFlexEnd]}
            >
              <Text
                style={[
                  Styles.rubicMedium,
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.colorPrimary,
                  Styles.dottedUnderlinePrimary,
                ]}
              >
                Share
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <View style={[Styles.padding16]}>
            <HeaderTab navigationEnabled={true} type={2} screen_name={'Campaigns'} icon={false} />
          </View>

          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            contentContainerStyle={[Styles.paddingBottom50]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <Tabs type={4} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
            <FlatList
              data={data}
              bounces={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              keyExtractor={(item, i) => `key-${i}`}
              contentContainerStyle={[Styles.marginTop24]}
              renderItem={({ item }) => {
                return (
                  <View style={[Styles.marginBottom8]}>
                    <CampaignCard data={item} />
                  </View>
                );
              }}
            />
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Campaigns;
